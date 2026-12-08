ALTER TABLE public.carrier_connections DROP CONSTRAINT carrier_connections_carrier_check;
ALTER TABLE public.carrier_connections ADD CONSTRAINT carrier_connections_carrier_check CHECK (carrier IN ('yalidine','guepex','ecotrack','dhd','zrexpress','procolis','noest','maystro','ecomdelivery','osenexpress','terminaldelivery','zimou','airtable'));
CREATE OR REPLACE FUNCTION public.set_carrier_credentials(p_store_id uuid, p_carrier text, p_credentials jsonb, p_settings jsonb DEFAULT '{}'::jsonb)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $function$
declare v_id uuid;
begin
  if auth.uid() is null or not private.has_store_role(p_store_id, array['owner','manager']) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if p_carrier not in ('yalidine','guepex','ecotrack','dhd','zrexpress','procolis','noest','maystro','ecomdelivery','osenexpress','terminaldelivery','zimou','airtable') then
    raise exception 'bad carrier';
  end if;
  if p_credentials is null or jsonb_typeof(p_credentials) <> 'object' then
    raise exception 'bad credentials';
  end if;
  insert into public.carrier_connections (store_id, carrier, settings, status, last_error)
  values (p_store_id, p_carrier, coalesce(p_settings, '{}'::jsonb), 'active', null)
  on conflict (store_id, carrier) do update
    set settings = coalesce(p_settings, '{}'::jsonb), status = 'active', last_error = null, updated_at = now()
  returning id into v_id;
  insert into public.carrier_credentials (connection_id, credentials)
  values (v_id, p_credentials)
  on conflict (connection_id) do update set credentials = excluded.credentials, updated_at = now();
  return v_id;
end $function$;