-- 0055 — Segurança: funções SECURITY DEFINER internas fora da API pública
-- Aplicada em dev e prod em 10/12/2026 (via Supabase MCP, nome
-- "security_revoke_internal_definer_functions"). Este arquivo registra no repo.
--
-- Motivo: o linter do Supabase apontava funções internas executáveis pelo papel
-- anon via /rest/v1/rpc (ex.: enviar_resumo_diario, varrer_leads_parados).
-- Elas continuam rodando via pg_cron, gatilhos (EXECUTE não é checado no disparo)
-- e service_role. Mantidas para anon/authenticated: get/accept_quote_by_token
-- (link público de orçamento) e os helpers usados nas políticas de RLS.
-- Idempotente: pode rodar de novo sem efeito colateral.

do $$
declare r record;
begin
  for r in
    select p.oid::regprocedure as sig, p.proname
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.proname in ('enviar_resumo_diario','varrer_leads_parados','fn_expire_enrollments',
        'fn_refresh_academy_catalog','check_lead_rate_limit','fn_unique_slug','fn_user_has_role',
        'tg_audit','tg_lead_created_automation','tg_lead_novo_whatsapp','tg_lead_status_whatsapp',
        'tg_quote_accepted_automation','handle_new_user')
  loop
    execute format('revoke execute on function %s from public, anon, authenticated', r.sig);
    execute format('grant execute on function %s to service_role', r.sig);
  end loop;

  -- Gatilho de pedidos (fn_tg_academy_orders_grant, SECURITY INVOKER) chama esta
  -- função: mantém para usuários logados, tira só do anon.
  for r in
    select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname = 'fn_grant_enrollment_from_order'
  loop
    execute format('revoke execute on function %s from public, anon', r.sig);
    execute format('grant execute on function %s to authenticated, service_role', r.sig);
  end loop;
end $$;
