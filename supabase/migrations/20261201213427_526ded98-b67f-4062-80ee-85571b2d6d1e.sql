CREATE OR REPLACE FUNCTION public.sync_order_stock_on_status_change()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  actor_id uuid;
  item record;
  v_net integer;
  v_qty integer;
  v_reason text;
BEGIN
  IF NEW.store_id IS NULL OR NEW.status IS NOT DISTINCT FROM OLD.status THEN
    RETURN NEW;
  END IF;

  IF NEW.status NOT IN ('shipped', 'returned') THEN
    RETURN NEW;
  END IF;

  IF NEW.status = 'returned'
    AND (NEW.return_restock IS NOT TRUE OR OLD.status NOT IN ('shipped', 'delivered')) THEN
    RETURN NEW;
  END IF;

  SELECT p.id INTO actor_id
  FROM public.profiles p
  WHERE p.id = auth.uid();

  FOR item IN
    SELECT oi.product_id, sum(oi.quantity)::integer AS quantity
    FROM public.order_items oi
    WHERE oi.order_id = NEW.id
      AND oi.store_id = NEW.store_id
      AND oi.product_id IS NOT NULL
    GROUP BY oi.product_id
  LOOP
    SELECT coalesce(sum(sm.change), 0)::integer INTO v_net
    FROM public.stock_movements sm
    WHERE sm.order_id = NEW.id
      AND sm.product_id = item.product_id
      AND sm.reason IN ('order_shipped', 'order_returned');

    IF NEW.status = 'shipped' THEN
      CONTINUE WHEN v_net <> 0;
      v_qty := -item.quantity;
      v_reason := 'order_shipped';
    ELSE
      CONTINUE WHEN v_net >= 0;
      v_qty := -v_net;
      v_reason := 'order_returned';
    END IF;

    UPDATE public.products
    SET stock = stock + v_qty,
        payload = jsonb_set(
          COALESCE(payload, '{}'::jsonb),
          '{stock}',
          to_jsonb(stock + v_qty),
          true
        )
    WHERE id = item.product_id
      AND store_id = NEW.store_id;

    INSERT INTO public.stock_movements (
      store_id, product_id, change, reason, order_id, created_by
    ) VALUES (
      NEW.store_id, item.product_id, v_qty, v_reason, NEW.id, actor_id
    );
  END LOOP;

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.sync_order_stock_on_status_change() FROM PUBLIC, anon, authenticated;