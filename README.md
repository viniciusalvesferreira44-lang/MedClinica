# Agendamento da Clínica

Sistema de agendamento de consultas para **uma única clínica privada**, com site público mobile-first, portal do paciente e áreas internas para recepção, profissionais e administração.

- **Status atual:** agendamento, gestão interna e funcionalidades de relacionamento com paciente estão implementados em código. Consulte [`STATUS_MVP.md`](./STATUS_MVP.md) para os limites e pendências de lançamento.
- **Acesso:** pacientes usam código enviado ao e-mail associado ao cadastro; equipe usa e-mail e senha com permissões por função. O agendamento público não exige conta.
- **Escopo clínico:** relatório pós-consulta escrito e liberado por médico com CRM. Prontuário longitudinal, receita digital, multi-clínica e multi-unidade continuam fora do escopo.

## Fonte da verdade

1. [`plano-de-negocios-clinica.md`](./plano-de-negocios-clinica.md) — documento principal. Em caso de conflito, ele prevalece.
2. [`Guia_visual_e_front_end_clinica.docx`](./Guia_visual_e_front_end_clinica.docx) — direção visual e referências de front-end.
3. [`.agents/plugins/clinica-agendamento/rules/AGENTS.md`](./.agents/plugins/clinica-agendamento/rules/AGENTS.md) — regras para agentes e convenções do projeto.

## Stack

| Camada | Tecnologia |
|---|---|
| Front-end e API | Next.js 15 (App Router) + React 19 + TypeScript |
| Estilo | Tailwind CSS 4 |
| Banco | PostgreSQL 16 |
| ORM | Prisma 6 |
| Validação | Zod (previsto para as rotas da Fase 1) |

## Requisitos

- Node.js 20 ou superior
- npm 10 ou superior
- PostgreSQL 16 **ou** Docker Desktop/Engine com Compose

## Configuração local

```bash
# 1. Dependências
npm install

# 2. Variáveis de ambiente
# Windows (PowerShell):
Copy-Item .env.example .env
# macOS/Linux:
cp .env.example .env
```

O arquivo `.env` não é versionado. Gere segredos fortes para `SESSION_SECRET` e `TOKEN_HASH_PEPPER` em produção. Em desenvolvimento, o `.env` padrão aponta para o banco local abaixo.

```bash
# 3a. Banco com Docker (recomendado)
docker compose up -d

# 3b. Banco local sem Docker
# Crie o banco manualmente:
#   createdb clinica_agendamento
# e ajuste DATABASE_URL no .env se necessário.

# 4. Migrations e dados iniciais
npm run db:migrate
npm run db:seed

# 5. Desenvolvimento
npm run dev
```

Acesse <http://localhost:3000>. A vitrine do design system fica em <http://localhost:3000/design-system> quando `NEXT_PUBLIC_SHOW_DESIGN_SYSTEM="true"`.

> **Importante:** `NEXT_PUBLIC_SHOW_DESIGN_SYSTEM` é lida em tempo de build. Em produção, defina como `"false"` **antes** de rodar `npm run build`; assim os links da vitrine somem e a rota `/design-system` responde 404.

## Scripts

| Script | O que faz |
|---|---|
| `npm run dev` | Inicia o Next.js em desenvolvimento |
| `npm run build` | Build de produção |
| `npm start` | Sobe o build de produção |
| `npm run lint` | ESLint (ignora `.next` e artefatos) |
| `npm run typecheck` | Verificação de tipos TypeScript |
| `npm run db:generate` | Gera o Prisma Client |
| `npm run db:migrate` | Aplica migrations (`prisma migrate deploy`) |
| `npm run db:migrate:dev` | Cria/aplica migrations em desenvolvimento |
| `npm run db:seed` | Popula `regras_clinica` e a clínica inicial |
| `npm run db:studio` | Abre o Prisma Studio |

## Estrutura

```text
prisma/
  schema.prisma           modelagem (Seção 13)
  migrations/             SQL, incluindo btree_gist e EXCLUDE (RN-01)
  seed.ts                 regras configuráveis e clínica inicial
src/
  app/                    rotas públicas, /agendar e /design-system
  components/             navegação, agendamento e feedback
  design-system/          tokens e componentes reutilizáveis
  features/               booking, schedule, portal, reception, professional, admin
  lib/                    Prisma singleton e regras de negócio
```

## Decisões de implementação relevantes

- **Regras configuráveis** vivem em `regras_clinica`; o código usa fallback apenas quando a tabela ainda não foi populada (`src/lib/rules.ts`). Nunca fixe prazos no código.
- **Sobreposição de horários** é garantida no PostgreSQL pela constraint `EXCLUDE` com `btree_gist` (`RN-01`), não apenas na interface.
- **Migrations com SQL bruto:** a constraint `EXCLUDE` e os `CHECK` não são representáveis no schema do Prisma. Ao criar novas migrations, revise o SQL para não removê-las; use `npm run db:migrate:dev -- --create-only` quando precisar ajustar manualmente.
- **Datas** são armazenadas em `timestamptz` (UTC) e exibidas no fuso `America/Sao_Paulo` (`D-13`).
- **Agendamento público** não exige conta; depois de existir cadastro, o paciente pode entrar com código de uso único e consultar agenda, histórico e dependentes. O link de gestão continua disponível para remarcar ou cancelar (`D-04`, RF-P20..P23).
- **Relatórios pós-consulta** só aparecem no portal depois da liberação do médico responsável. Pacientes adultos veem os próprios relatórios; para menores, o acesso é pela conta do responsável legal.
- **Prontuário completo e receita digital** não são oferecidos neste sistema (`D-10`).
- **CPF** não é exigido no agendamento online; é coletado no check-in presencial (`D-15`).
- **Notificações** nunca contêm dados clínicos nem o motivo da consulta (`D-16`, `RN-13`).
- **Acessibilidade-alvo:** WCAG 2.2 AA, alvos de toque ≥ 44 × 44 px e estados nunca dependentes apenas de cor (`D-20`).

## Qualidade

Antes de abrir uma alteração, rode:

```bash
npm run lint
npm run typecheck
npm run build
```

Para validar o schema do Prisma sem conectar ao banco:

```bash
npx prisma validate
```

## Pendências que dependem da clínica

Os dados `[A DEFINIR]` não devem ser inventados. Principais pendências: nome/identidade (`O-01`), fotos (`O-02`), especialidades e profissionais (`O-03`), convênios (`O-04`), endereço e horários (`O-05`), política de faltas (`O-07`), encarregado de dados/LGPD (`O-09`) e infraestrutura (`O-11`). A lista completa está na Seção 18 do plano.
