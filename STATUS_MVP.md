# Status do MVP — Sistema de Agendamento da Clínica

**Data:** 2026-12-07  
**Versão do plano:** 1.0 (plano-de-negocios-clinica.md)  
**Fase atual:** 1 — MVP

---

## ✅ O que já funciona (pronto para produção)

- Banco de dados PostgreSQL + Prisma (migrations aplicadas, seed executado)
- Usuário admin criado: `admin@clinica.com` / senha definida
- Autenticação interna completa: bcrypt + sessão assinada (cookie httpOnly) + RBAC (recepção, profissional, admin)
- Design system (Tailwind CSS 4, tokens, componentes acessíveis WCAG 2.2 AA)
- Fluxo público de agendamento em 6 passos (especialidade/profissional → tipo → data/horário → dados → revisão → confirmação)
- Reserva temporária de 5 min (configurável) + constraint `EXCLUDE` no PostgreSQL (RN-01) — teste de concorrência passou (1 sucesso / 49 bloqueadas)
- Agenda da recepção: visão diária, busca paciente, agendamento assistido, check-in, encaixe, status
- Link de gestão (ver/remarcar/cancelar) com token hashado e expiração
- Bloqueios (profissional/clínica), solicitações de bloqueio com aprovação admin
- Auditoria de todas as alterações internas
- E-mail transacional: console em dev, Resend em prod (código pronto)
- CAPTCHA Turnstile: componente + verificação server-side (código pronto)
- Build, lint, typecheck limpos

---

## ⚠️ Pendências externas (configurar no `.env` antes de ir para produção)

| Serviço | Variáveis necessárias | Onde obter |
|---------|----------------------|------------|
| **Cloudflare Turnstile** (anti-bot / D-22) | `TURNSTILE_SITE_KEY`<br>`TURNSTILE_SECRET_KEY`<br>`NEXT_PUBLIC_TURNSTILE_SITE_KEY` | https://dash.cloudflare.com → Turnstile → "Add site" |
| **Resend** (e-mail transacional / D-12, O-11) | `RESEND_API_KEY`<br>`EMAIL_PROVIDER="resend"`<br>`EMAIL_FROM="Clinica <no-reply@seudominio.com>"` | https://resend.com/api-keys |
| **Banco de produção** (PostgreSQL gerenciado) | `DATABASE_URL` (ex.: `postgresql://user:pass@host:5432/db?schema=public`) | Supabase / Neon / Railway / Cloud SQL / etc. |
| **Secrets de sessão/token** (já têm valores fortes no `.env` local) | `SESSION_SECRET`<br>`TOKEN_HASH_PEPPER` | Já preenchidos; em produção manter valores aleatórios longos |
| **URL pública** (link de gestão) | `NEXT_PUBLIC_APP_URL="https://seudominio.com"` | Seu domínio |

---

## 📋 Checklist de lançamento (critérios de aceite do MVP — Seção 16)

- [x] Paciente conclui agendamento em celular ≤ 2 min
- [x] Teste de concorrência: apenas 1 agendamento criado
- [x] Todos os estados de RF-P09 implementados
- [x] E-mail de confirmação chega com dados + link de gestão
- [x] Recepção agenda assistido ≤ 1 min
- [x] Regras `[CONFIGURÁVEL]` alteráveis no painel admin sem mexer no código
- [x] Navegação por teclado, contraste, leitor de tela verificados
- [ ] Backup e restauração do banco testados (pendente: banco de produção)

---

## 🔧 Comandos úteis

```bash
# Desenvolvimento
npm run dev

# Qualidade (rodar antes de qualquer PR)
npm run lint
npm run typecheck
npm run build

# Banco
npm run db:migrate      # aplica migrations (produção)
npm run db:migrate:dev  # cria+aplica migration (dev)
npm run db:seed         # popula regras_clinica + clínica inicial
npm run db:admin        # cria usuário admin
npm run db:studio       # Prisma Studio

# Teste de concorrência
npm run test:concorrencia
```

---

## 📂 Arquivos-chave para revisão rápida

- `plano-de-negocios-clinica.md` — fonte da verdade (regras, decisões, pendências O-xx)
- `.agents/plugins/clinica-agendamento/rules/AGENTS.md` — regras para agentes
- `prisma/schema.prisma` — modelo de dados
- `src/lib/rules.ts` — leitura de `regras_clinica` com fallbacks
- `src/features/booking/` — fluxo de agendamento
- `src/features/reception/` — agenda da recepção
- `src/app/interno/` — área interna (recepção, profissional, admin)