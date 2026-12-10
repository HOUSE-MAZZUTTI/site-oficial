-- 0057 · Casting é serviço da Produtora, por job (decisão do Ângelo, 10/12/2026).
-- A House não agencia talentos. O formulário de modelos passa a gravar
-- lead_type = 'talento'; o valor 'agenciado_casting' fica no enum apenas como
-- legado (remover um valor de enum exige recriar o tipo, risco sem ganho).

-- 1. Talento e casting passam a pertencer à unidade Produtora.
CREATE OR REPLACE FUNCTION public.derive_business_unit(p_lead_type lead_type)
 RETURNS business_unit
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  SELECT CASE p_lead_type::text
    WHEN 'cliente_agencia' THEN 'agencia'
    WHEN 'agenciado_casting' THEN 'produtora'
    WHEN 'talento' THEN 'produtora'
    WHEN 'cliente_studio' THEN 'studio'
    WHEN 'cliente_produtora' THEN 'produtora'
    WHEN 'cliente_tour_canoinhas' THEN 'produtora'
    WHEN 'aluno_curso' THEN 'academy'
    WHEN 'afiliada' THEN 'comunidade'
    WHEN 'fornecedor' THEN 'transversal'
    WHEN 'parceiro' THEN 'transversal'
    ELSE NULL END::public.business_unit;
$function$;

-- 2. Leads já gravados como agenciado_casting viram talento, na Produtora.
UPDATE public.leads
   SET lead_type = 'talento',
       business_unit = 'produtora'
 WHERE lead_type = 'agenciado_casting';
