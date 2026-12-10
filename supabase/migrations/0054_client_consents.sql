-- Aceite de início de atendimento (housemazzutti.com/pt/aceite).
-- Cada clique em "Li e concordo" gera um código (HM-XXXXXX) que o cliente envia
-- no WhatsApp da House; a mensagem liga o aceite ao número, sem coletar PII no site.

CREATE TABLE IF NOT EXISTS client_consents (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at    timestamptz NOT NULL DEFAULT now(),
  code          text NOT NULL UNIQUE,          -- ex: HM-7F3K9Q
  terms_version text NOT NULL,                 -- ex: termos-privacidade-2026-06
  policies      text[] NOT NULL,               -- slugs aceitos
  ip            text,
  user_agent    text
);

ALTER TABLE client_consents ENABLE ROW LEVEL SECURITY;

-- INSERT só pela API route (service role). Leitura reservada ao CRM.
CREATE POLICY "auth_read" ON client_consents
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE INDEX ON client_consents (created_at DESC);
