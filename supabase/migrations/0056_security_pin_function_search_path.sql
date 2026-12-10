-- 0056: fixa o search_path das funções do schema public que não tinham um.
-- Usa o mesmo caminho padrão do banco ("public, extensions"), então o comportamento
-- das funções não muda; apenas deixa de depender do search_path de quem chama
-- (alerta "function_search_path_mutable" do Supabase).
-- Funções de extensões (pg_trgm, unaccent, pg_jsonschema) não são alteradas.
do $$
declare r record;
begin
  for r in
    select p.oid::regprocedure as sig
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.prokind in ('f', 'p')
      and not exists (select 1 from pg_depend d where d.objid = p.oid and d.deptype = 'e')
      and not exists (
        select 1 from unnest(coalesce(p.proconfig, '{}')) c where c like 'search_path=%'
      )
  loop
    execute format('alter function %s set search_path = public, extensions, pg_temp', r.sig);
  end loop;
end $$;
