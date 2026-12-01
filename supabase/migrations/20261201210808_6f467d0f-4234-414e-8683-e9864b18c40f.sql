CREATE OR REPLACE FUNCTION public.adjust_stock(p_product_id uuid, p_change integer, p_reason text DEFAULT 'manual'::text)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_store uuid;
  v_stock integer;
  v_new integer;
  v_change integer := COALESCE(p_change, 0);
BEGIN
  IF p_product_id IS NULL THEN
    RAISE EXCEPTION 'p_product_id is required' USING ERRCODE = '22023';
  END IF;
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'not allowed' USING ERRCODE = '42501';
  END IF;

  SELECT store_id, stock INTO v_store, v_stock
  FROM public.products WHERE id = p_product_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Product not found' USING ERRCODE = 'P0002';
  END IF;
  IF NOT private.has_store_role(v_store, ARRAY['owner','manager','stock_keeper']) THEN
    RAISE EXCEPTION 'not allowed' USING ERRCODE = '42501';
  END IF;

  IF v_stock::bigint + v_change::bigint < 0 THEN
    RAISE EXCEPTION 'Stock cannot go negative (current %, delta %)', v_stock, v_change
      USING ERRCODE = '22003';
  END IF;
  v_new := v_stock + v_change;

  UPDATE public.products
  SET stock = v_new,
      payload = jsonb_set(COALESCE(payload, '{}'::jsonb), '{stock}', to_jsonb(v_new), true)
  WHERE id = p_product_id AND store_id = v_store;

  INSERT INTO public.stock_movements (store_id, product_id, change, reason, created_by)
  VALUES (v_store, p_product_id, v_change, COALESCE(NULLIF(btrim(p_reason), ''), 'manual'), auth.uid());
  RETURN v_new;
END;
$function$;

REVOKE ALL ON FUNCTION public.adjust_stock(uuid, integer, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.adjust_stock(uuid, integer, text) TO authenticated, service_role;