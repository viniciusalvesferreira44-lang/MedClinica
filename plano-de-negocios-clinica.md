---
documento: Plano de Negócios e Especificação do Produto — Sistema de Agendamento da Clínica
versao: 1.1
data: 2026-12-08
status: rascunho para validação com a clínica
idioma: pt-BR
fonte_da_verdade: este arquivo
documentos_relacionados: Guia_visual_e_front_end_clinica.docx (06 dez 2026)
local_de_armazenamento: 'C:\Users\adela\OneDrive\Documentos\MEDICO'
---

# Plano de Negócios e Especificação do Produto
## Sistema de agendamento para uma clínica privada

---

## 0. Instruções para IAs e leitores (LER PRIMEIRO)

1. **Este arquivo é a fonte única da verdade** do projeto. Se uma conversa anterior, rascunho ou outro documento contradisser este arquivo, **prevalece este arquivo**.
2. **Ordem de precedência dentro do documento:** Seção 3 (Registro de decisões) > Seções 7 a 14 (especificação) > Seções 1, 2 e 15 (contexto e negócio).
3. **IDs estáveis.** Cite sempre pelo ID: `D-xx` decisão, `O-xx` pendência aberta, `RF-xxx` requisito funcional, `RN-xx` regra de negócio, `RNF-xx` requisito não funcional, `R-xx` risco.
4. **Não invente dados.** Tudo marcado `[A DEFINIR]` ou listado na Seção 18 (`O-xx`) depende da clínica. Pergunte ao responsável; não preencha por conta própria.
5. **`[CONFIGURÁVEL]`** indica valor padrão sugerido, ajustável pela clínica no painel administrativo (tabela `regras_clinica`). Nunca fixar esses valores no código.
6. **Terminologia fixa** (ver Glossário, Seção 19): usar sempre "profissional" (nunca "médico" como termo de sistema), "agendamento", "horário", "recepção", "link de gestão".
7. **Fases:** só implementar o que pertence à fase atual (Seção 6). Itens de fases futuras não entram no código antes da validação da fase anterior.
8. **Ao alterar qualquer regra:** atualizar o Registro de decisões (Seção 3), o Registro de alterações (final do documento) e incrementar `versao`.

---

## 1. Resumo executivo

**Produto.** Um site de agendamento de consultas para **uma única clínica privada**, com duas frentes: (a) uma experiência pública, **mobile-first**, em que o paciente marca, consulta e gerencia uma consulta com clareza e poucas etapas; (b) uma **área interna** em que a recepção, os profissionais e a administração operam a agenda no dia a dia.

**Problema.** O agendamento depende do horário e da disponibilidade da recepção; o paciente precisa ligar, esperar e muitas vezes não recebe confirmação imediata. A recepção gasta tempo com tarefas repetitivas e a clínica perde consultas por falhas de comunicação e faltas sem aviso.

**Solução.** Agendamento online 24 horas, com confirmação imediata, regras da clínica aplicadas automaticamente, agenda interna rápida e, em fases posteriores, lembretes, conta do paciente, convênios e demais recursos conforme a necessidade validada.

**Prioridade do MVP (`D-02`).** Fluxo de agendamento do paciente + agenda e operação da recepção. Todo o resto é secundário.

**Fora do escopo deste plano (`D-10`).** Prontuário longitudinal completo e receita digital, marketplace de várias clínicas, busca por localização e avaliações públicas. O escopo inclui apenas relatório pós-consulta redigido e liberado por médico com CRM.

---

## 2. Contexto de mercado e implicações

Os números abaixo vêm de estudos diferentes e **não são previsão para esta clínica**. Servem para orientar prioridades.

| Dado | O que mostra | Fonte |
|---|---|---|
| 84% | acessos pelo celular | Perfil do Paciente Digital 2025, Doctoralia |
| 64% | clínicas e hospitais oferecem agendamento online | Panorama das Clínicas e Hospitais 2025, Doctoralia |
| 64% | oferecem confirmação de consultas online | Panorama das Clínicas e Hospitais 2025, Doctoralia |
| 33% | agendamentos feitos fora do horário comercial | Perfil do Paciente Digital 2025, Doctoralia |
| 29% | oferecem pagamento online | Panorama das Clínicas e Hospitais 2025, Doctoralia |
| 21% | oferecem check-in online | Panorama das Clínicas e Hospitais 2025, Doctoralia |

**Implicações adotadas:**

- O celular é a referência de projeto (`D-03`): textos curtos, controles fáceis de tocar, poucas etapas por tela.
- O agendamento não pode depender do horário da recepção; confirmação e instruções aparecem imediatamente (`D-11`).
- Pagamento online e check-in online são menos difundidos; ficam para fases futuras, após validar o fluxo básico (`D-07`, Fases 3 e 4).

---

## 3. Registro de decisões

Estas decisões estão **fechadas** para a versão 1.1. Para mudar uma, registrar na Seção 20.

| ID | Decisão |
|---|---|
| D-01 | Sistema **single-tenant**: uma clínica, uma unidade física no MVP. Sem multi-clínica, sem multi-unidade. |
| D-02 | O MVP prioriza o **fluxo de agendamento do paciente** e a **agenda da recepção**. |
| D-03 | Design **mobile-first**. A área da recepção é projetada para tablet e desktop (≥ 768 px), mas deve funcionar em celular. |
| D-04 | No MVP o paciente **agenda sem criar conta e sem senha**. Gerencia o agendamento por **link de gestão** enviado por e-mail. Conta do paciente é Fase 2. |
| D-05 | Termo de sistema: **"profissional"** (a clínica pode ter outros profissionais de saúde além de médicos). |
| D-06 | MVP atende **apenas presencial**. O seletor de modalidade só aparece quando a clínica ativar teleconsulta (Fase 4). |
| D-07 | **Pagamento online fora do MVP** (Fase 4, condicionado à validação). No agendamento exibe-se valor ou orientação de convênio apenas como informação. |
| D-08 | **Convênios** completos (seleção, carteirinha, regras de cobertura) são Fase 3. No MVP exibe-se apenas um texto configurável de orientação ("Atendimento por convênio: consulte a recepção"). Se a maioria dos atendimentos for por convênio, revisar (ver `O-04`). |
| D-09 | Banco de dados: **PostgreSQL** (dados fortemente relacionais e consistência crítica de horários). |
| D-10 | Prontuário longitudinal completo e receita digital permanecem fora do escopo. O sistema permite relatório pós-consulta em texto (resumo, conduta e medicações), escrito pelo médico vinculado ao atendimento concluído e liberado por ele. Paciente adulto vê o próprio relatório; para menor, só a conta do responsável legal cadastrado. O e-mail do paciente e do responsável ficam em campos separados. A liberação exige CRM cadastrado, edição recolhe o relatório até nova liberação e conteúdo clínico nunca é enviado em e-mail. |
| D-11 | **Confirmação imediata** (tela + e-mail) no MVP. **Lembretes** programados são Fase 2. |
| D-12 | Canal de notificação no MVP: **e-mail transacional**. WhatsApp/SMS: avaliar na Fase 2. |
| D-13 | Datas armazenadas em UTC (`timestamptz`) e exibidas no fuso da clínica `[CONFIGURÁVEL]`, padrão `America/Sao_Paulo`. |
| D-14 | **Remarcar** = criar um novo agendamento e cancelar o anterior com vínculo (`remarcado_de_id`). "Remarcado" **não é um status**. |
| D-15 | Dados mínimos no agendamento online: nome, data de nascimento, telefone, e-mail. **CPF não é exigido online**; é coletado pela recepção no check-in da primeira consulta (cadastro completo). |
| D-16 | Notificações **nunca** contêm dados clínicos. O campo "motivo da consulta" é opcional e não aparece em e-mails. |
| D-17 | Idioma da interface: pt-BR, tom acolhedor, textos curtos, sem termos técnicos. |
| D-18 | Stack **recomendada** (revisável pelo desenvolvedor): Next.js (App Router) + TypeScript + Tailwind CSS, com API no próprio Next.js (monólito) e PostgreSQL com ORM (ex.: Prisma). Separar o back-end só se houver necessidade comprovada. |
| D-19 | Estrutura do front end: `app/`, `components/`, `design-system/`, `features/` (conforme o guia visual), com `admin` acrescentado a `features/`. |
| D-20 | Nível de acessibilidade-alvo: **WCAG 2.2 AA**. |
| D-21 | O horário é **reservado temporariamente** (padrão 5 min `[CONFIGURÁVEL]`) enquanto o paciente preenche os dados. |
| D-22 | Proteção contra agendamentos falsos: CAPTCHA + limite de requisições + limite de agendamentos futuros por contato (`RN-05`). |

---

## 4. Visão, objetivos e métricas

**Visão.** Ser o caminho mais simples para marcar uma consulta nesta clínica e a ferramenta mais rápida para a recepção operar a agenda.

**Objetivos de negócio**

| ID | Objetivo |
|---|---|
| OB-1 | Captar agendamentos 24 horas, inclusive fora do horário de atendimento da recepção. |
| OB-2 | Reduzir o tempo da recepção gasto com agendamento, remarcação e confirmação manuais. |
| OB-3 | Reduzir faltas (no-show) com confirmação imediata e, na Fase 2, lembretes. |
| OB-4 | Dar à administração visibilidade sobre ocupação da agenda e faltas. |

**Indicadores (KPIs).** Linha de base de todos: `[A DEFINIR]` (medir antes do lançamento, quando possível).

| KPI | Definição | Meta sugerida |
|---|---|---|
| Conclusão do funil | agendamentos concluídos ÷ sessões que iniciaram o fluxo | `[A DEFINIR]` após 30 dias de uso |
| Tempo para agendar (paciente) | do clique em "Agendar consulta" à confirmação | ≤ 2 min |
| Tempo de agendamento assistido (recepção) | busca de paciente até confirmação | ≤ 1 min |
| Agendamentos fora do horário comercial | % dos agendamentos online criados fora do expediente | acompanhar (sem meta) |
| Taxa de faltas | agendamentos `faltou` ÷ agendamentos que deveriam ocorrer | reduzir em relação à linha de base |
| Ocupação da agenda | horários ocupados ÷ horários ofertados, por profissional | `[A DEFINIR]` |

---

## 5. Perfis de usuário

| Perfil | Quem é | Autenticação | Fase |
|---|---|---|---|
| Paciente | Quem agenda para si ou como responsável por um menor | Sem login no MVP (link de gestão); conta por código no e-mail na Fase 2 | 1 |
| Recepção | Funcionários que operam a agenda | E-mail + senha | 1 |
| Administrador | Gestão da clínica | E-mail + senha (2FA recomendado na Fase 2) | 1 |
| Profissional | Quem atende | E-mail + senha | 2 |

**Matriz de permissões**

| Ação | Paciente | Recepção | Profissional | Admin |
|---|---|---|---|---|
| Agendar online | ✔ | — | — | — |
| Agendar em nome do paciente | — | ✔ | — | ✔ |
| Ver/gerir o próprio agendamento (link) | ✔ | — | — | — |
| Ver agenda de todos os profissionais | — | ✔ | — | ✔ |
| Ver a própria agenda | — | — | ✔ | ✔ |
| Check-in e mudança de status | — | ✔ | ✔ (próprios) | ✔ |
| Encaixe | — | ✔ | — | ✔ |
| Cadastrar profissionais, horários, bloqueios, regras | — | — | — | ✔ |
| Ver log de auditoria | — | — | — | ✔ |

---

## 6. Escopo por fases

| Fase | Nome | Conteúdo | Condição |
|---|---|---|---|
| 0 | Fundamentos | Identidade visual, design system (botões, campos, tipografia, cores, estados), modelagem do banco | — |
| 1 | **MVP** | Site público, fluxo de agendamento mobile, confirmação por tela e e-mail, link de gestão (ver/remarcar/cancelar), agenda da recepção, agendamento assistido, check-in, encaixe, painel administrativo básico, log de auditoria | — |
| 2 | Relacionamento | Conta do paciente (acesso por código), histórico, dependentes, lembretes por e-mail (WhatsApp/SMS a avaliar), agenda do profissional, arquivo de calendário (.ics), relatórios operacionais e relatório pós-consulta com liberação médica | Após validar a Fase 1 |
| 3 | Operação ampliada | Convênios, lista de espera, check-in online | Conforme necessidade validada |
| 4 | Recursos avançados | Pagamento online, teleconsulta | Conforme necessidade validada |
| — | Fora do escopo | Prontuário longitudinal, receita digital, multi-clínica, multi-unidade, busca por localização, avaliações públicas | — |

---

## 7. Requisitos funcionais

### 7.1 Site público e agendamento (paciente)

| ID | Requisito | Fase |
|---|---|---|
| RF-P01 | Página inicial com apresentação breve, especialidades, equipe, endereço, contato e o botão **"Agendar consulta"**, sempre visível (fixo em telas pequenas). | 1 |
| RF-P02 | Escolher **especialidade ou profissional** (os dois caminhos), sem exigir que o paciente conheça a estrutura interna da clínica. | 1 |
| RF-P03 | Escolher o tipo de consulta quando aplicável (ex.: primeira consulta, retorno). Modalidade só quando teleconsulta estiver ativa (`D-06`). | 1 |
| RF-P04 | Selecionar data e horário: mostrar primeiro os **próximos horários disponíveis**, em lista escaneável; mostrar unidade/endereço. Estados disponível / selecionado / indisponível diferenciados por **texto ou forma, além da cor**. | 1 |
| RF-P05 | Informar dados mínimos (`D-15`), sem criar senha. Aceite de consentimento LGPD. Se menor de 18 anos, dados do responsável (`RN-08`). Campo "motivo da consulta" opcional (`D-16`). | 1 |
| RF-P06 | Revisar e confirmar: profissional, tipo, data, hora, local e valor ou orientação de convênio quando aplicável. | 1 |
| RF-P07 | Confirmação na tela **e** por e-mail, com data, horário e endereço destacados, instruções de chegada e link de gestão. | 1 |
| RF-P08 | Link de gestão: ver, remarcar e cancelar o agendamento conforme `RN-04`. | 1 |
| RF-P09 | Estados de interface desenhados antes da implementação: carregamento, sem horários disponíveis (com orientação), falha de conexão (com tentar novamente), erro de validação (preservando o que foi preenchido e indicando campo e correção) e sucesso. | 1 |
| RF-P10 | Aviso permanente de urgência/emergência (`RN-14`). | 1 |
| RF-P20 | Conta do paciente com acesso por código de uso único enviado ao e-mail. | 2 |
| RF-P21 | Próximas consultas e histórico. | 2 |
| RF-P22 | Dados pessoais e **dependentes**. | 2 |
| RF-P23 | Lembretes (padrão 24 h antes `[CONFIGURÁVEL]`) com ações de confirmar, remarcar ou cancelar. | 2 |
| RF-P24 | Adicionar ao calendário (.ics). | 2 |
| RF-P25 | Ver relatórios pós-consulta liberados: paciente adulto consulta os próprios; paciente menor só é visível à conta vinculada ao responsável legal cadastrado. Rascunhos nunca são exibidos. | 2 |
| RF-P30 | Convênios: seleção, carteirinha e regras de cobertura. | 3 |
| RF-P31 | Lista de espera: aviso quando um horário desejado vagar. | 3 |
| RF-P32 | Check-in online. | 3 |
| RF-P40 | Pagamento online. | 4 |
| RF-P41 | Teleconsulta (link, sala de espera, teste de câmera e microfone). | 4 |

### 7.2 Recepção

| ID | Requisito | Fase |
|---|---|---|
| RF-R01 | **Agenda do dia**: visão diária, filtro por profissional e por status. | 1 |
| RF-R02 | **Busca rápida de paciente** por nome, telefone, CPF ou data de nascimento. | 1 |
| RF-R03 | **Agendamento assistido** (telefone ou balcão), com cadastro rápido de paciente. | 1 |
| RF-R04 | Remarcar e cancelar em nome do paciente, com motivo obrigatório. | 1 |
| RF-R05 | **Check-in** (marcar chegada) e **fila de chegada**. | 1 |
| RF-R06 | Alterar status: em atendimento, concluída, faltou. | 1 |
| RF-R07 | **Encaixe**: agendamento fora da grade, somente por recepção ou administrador, marcado como `encaixe` (`RN-01`). | 1 |
| RF-R08 | Cadastro completo do paciente no check-in (inclui CPF, `D-15`). | 1 |
| RF-R09 | Ao bloquear período com agendamentos existentes, listar os afetados e permitir cancelar/remarcar com aviso automático por e-mail (`RN-09`). | 1 |

### 7.3 Profissional (Fase 2)

| ID | Requisito | Fase |
|---|---|---|
| RF-S01 | Agenda pessoal (dia e semana) e consultas do dia. | 2 |
| RF-S02 | Ver dados do agendamento e do paciente necessários ao atendimento (sem prontuário, `D-10`). | 2 |
| RF-S03 | Marcar os próprios atendimentos como em atendimento, concluída ou faltou. | 2 |
| RF-S04 | Solicitar bloqueio de horários (aprovado pela administração). | 2 |
| RF-S05 | Médico com CRM cadastrado pode salvar relatório do próprio atendimento concluído e liberá-lo ao paciente ou responsável legal. Editar um relatório liberado o recolhe até nova liberação. | 2 |

### 7.4 Administração

| ID | Requisito | Fase |
|---|---|---|
| RF-A01 | CRUD de **profissionais** (nome de exibição, registro profissional, foto, bio curta, especialidade, ativo). | 1 |
| RF-A02 | CRUD de **especialidades** e **tipos de consulta** (nome, duração, valor particular). | 1 |
| RF-A03 | **Disponibilidade semanal** por profissional (dia da semana, início, fim). | 1 |
| RF-A04 | **Bloqueios** de horário (por profissional ou da clínica toda: férias, feriados, folgas). | 1 |
| RF-A05 | Editar **regras da clínica** (`regras_clinica`, Seção 8). | 1 |
| RF-A06 | Gerir usuários internos e papéis. | 1 |
| RF-A07 | Dados institucionais da clínica (nome, endereço, telefone, instruções de chegada, texto de orientação de convênio). | 1 |
| RF-A08 | Visualizar o **log de auditoria**. | 1 |
| RF-A09 | **Relatórios**: ocupação, faltas, agendamentos por origem (online/recepção), horários mais procurados. | 2 |

---

## 8. Regras de negócio

| ID | Regra |
|---|---|
| RN-01 | Um profissional **não pode ter dois agendamentos ativos com horários sobrepostos**. Garantido **no banco de dados** (Seção 13), não apenas na interface. Exceção: agendamentos marcados como `encaixe` (somente recepção/administração). |
| RN-02 | Reserva temporária do horário durante o preenchimento: **5 minutos** `[CONFIGURÁVEL]`. Ao expirar, o horário volta a ficar disponível. |
| RN-03 | Antecedência mínima para agendar: **2 horas**; máxima: **60 dias** `[CONFIGURÁVEL]`. |
| RN-04 | O paciente pode cancelar ou remarcar pelo link de gestão até **24 horas antes** `[CONFIGURÁVEL]`. Depois disso, apenas pela recepção. |
| RN-05 | Máximo de **3 agendamentos futuros ativos** por telefone ou e-mail `[CONFIGURÁVEL]`. |
| RN-06 | Tolerância de atraso: **15 minutos** `[CONFIGURÁVEL]`. Após isso, a recepção decide entre encaixar ou remarcar. |
| RN-07 | Faltas são registradas (`faltou`). Política de penalidade: `[A DEFINIR]` (`O-07`). Padrão no MVP: **sem bloqueio automático**. |
| RN-08 | Paciente menor de 18 anos exige **responsável** (nome, CPF, telefone). |
| RN-09 | Cancelamento feito pela clínica: o paciente é notificado por e-mail **imediatamente**, com link para remarcação prioritária. |
| RN-10 | Os horários ofertados = disponibilidade do profissional − bloqueios − agendamentos ativos − reservas ativas; a duração vem do tipo de consulta. |
| RN-11 | Feriados e fechamentos são **bloqueios da clínica inteira**. |
| RN-12 | Regra de janela para o tipo "retorno": `[A DEFINIR]` (`O-08`). |
| RN-13 | Notificações não contêm dados clínicos (`D-16`). |
| RN-14 | Texto fixo e visível: *"Em caso de urgência ou emergência, ligue 192 (SAMU) ou procure um pronto-atendimento."* |
| RN-15 | Todo horário exibido ao usuário aparece no fuso da clínica (`D-13`). |
| RN-16 | Só é ofertado horário se o profissional tiver disponibilidade e o tipo de consulta for compatível com ele. |
| RN-17 | Toda alteração feita por usuário interno gera registro de auditoria (quem, quando, o quê, antes e depois). |
| RN-18 | O link de gestão é único por agendamento, não adivinhável, e expira após o horário da consulta. |

**Parâmetros em `regras_clinica`:**
`reserva_minutos`=5, `antecedencia_min_horas`=2, `antecedencia_max_dias`=60, `cancelamento_limite_horas`=24, `max_agendamentos_futuros_por_contato`=3, `tolerancia_atraso_min`=15, `lembrete_horas_antes`=24 (Fase 2), `fuso_horario`=America/Sao_Paulo.

---

## 9. Estados do agendamento

| Status | Significado | Fase |
|---|---|---|
| `reservada` | Horário retido temporariamente durante o preenchimento (expira em `RN-02`). Não é um agendamento confirmado. | 1 |
| `agendada` | Agendamento criado e confirmado pelo sistema (e-mail enviado). | 1 |
| `confirmada` | O paciente reconfirmou após um lembrete. | 2 |
| `chegou` | Check-in realizado na recepção. | 1 |
| `em_atendimento` | Consulta em andamento. | 1 |
| `concluida` | Consulta finalizada. | 1 |
| `cancelada_paciente` | Cancelada pelo paciente (link ou recepção a pedido dele). | 1 |
| `cancelada_clinica` | Cancelada pela clínica (profissional indisponível etc.). | 1 |
| `faltou` | Paciente não compareceu. | 1 |

**Status ativos** (ocupam horário): `reservada`, `agendada`, `confirmada`, `chegou`, `em_atendimento`.

**Transições permitidas**

| De | Para |
|---|---|
| `reservada` | `agendada`; (expira e é removida) |
| `agendada` | `confirmada`, `chegou`, `cancelada_paciente`, `cancelada_clinica`, `faltou` |
| `confirmada` | `chegou`, `cancelada_paciente`, `cancelada_clinica`, `faltou` |
| `chegou` | `em_atendimento`, `cancelada_paciente`, `cancelada_clinica` |
| `em_atendimento` | `concluida` |
| `concluida`, `cancelada_*`, `faltou` | estados finais |

Remarcação não muda status: gera novo agendamento e cancela o anterior (`D-14`).

---

## 10. Fluxos principais

### 10.1 Fluxo de agendamento do paciente (6 passos)

1. **Escolher especialidade ou profissional.**
2. **Escolher atendimento** (tipo de consulta; modalidade só se teleconsulta estiver ativa).
3. **Selecionar data e horário** (próximos horários primeiro). Ao escolher, o horário é reservado (`RN-02`).
4. **Informar dados** (mínimos, sem senha, consentimento LGPD, responsável se menor).
5. **Revisar e confirmar.**
6. **Concluir:** confirmação na tela e por e-mail, instruções de chegada, ações de remarcar/cancelar.

Interface: barra de progresso curta, mensagens claras, preservação dos dados em caso de erro, todos os estados de `RF-P09` desenhados.

### 10.2 Cenários de exceção e tratamento

| Cenário | Tratamento |
|---|---|
| Dois pacientes escolhem o mesmo horário | Reserva temporária + restrição no banco (`RN-01`, `RN-02`); o segundo recebe aviso e novas opções, sem perder os dados preenchidos. |
| Reserva expira durante o preenchimento | Aviso claro, tentativa de reservar novamente o mesmo horário; se ocupado, mostrar alternativas próximas. |
| Sem horários disponíveis | Estado vazio com orientação (outros profissionais, outras datas, telefone da clínica). Lista de espera só na Fase 3. |
| Falha de conexão | Mensagem de falha recuperável, botão "Tentar novamente", dados preservados. |
| Falha no envio do e-mail | Agendamento mantido; confirmação aparece na tela; nova tentativa de envio registrada em `notificacoes`; recepção pode reenviar. |
| Profissional indisponível de última hora | Cancelamento pela clínica (`RN-09`), aviso imediato e link de remarcação prioritária. |
| Paciente falta | Status `faltou`, contador de faltas, política conforme `RN-07`. |
| Atraso do paciente | `RN-06`. |
| Cancelamento tardio | `RN-04`: só pela recepção. |
| Paciente menor de idade | `RN-08`. |
| Cadastro duplicado | Recepção identifica por nome + data de nascimento + telefone e CPF (quando houver) e unifica. |
| Agendamentos falsos ou abusivos | `D-22` e `RN-05`. |
| Feriado ou fechamento | `RN-11`. |
| Urgência/emergência | `RN-14`. |

### 10.3 Fluxo da recepção (dia a dia)

Abrir a agenda do dia → buscar paciente → agendar/remarcar/cancelar → check-in na chegada → acompanhar a fila → marcar status → registrar faltas ao final do dia.

---

## 11. Direção visual e experiência (do guia visual)

**Conceito.** Acolhimento, clareza e confiança. Profissional e humano, sem estética excessivamente hospitalar. A identidade final será ajustada ao nome, logotipo e personalidade reais da clínica (`O-01`).

**Paleta inicial (design tokens)**

| Token | Hex | Uso |
|---|---|---|
| `azul-profundo` | `#123B4A` | Navegação, títulos, estrutura |
| `verde-petroleo` | `#087E83` | Ação principal e links importantes |
| `fundo-claro` | `#F7F9F8` | Fundo geral e áreas de leitura |
| `neutro` | `#E5ECEB` | Divisórias e fundos de apoio |
| `texto` | `#25333B` | Texto principal (manter contraste alto) |

Nota: texto branco sobre `#087E83` tem contraste estimado em cerca de 4,9:1, acima do mínimo AA de 4,5:1. **Validar todos os pares de cores com ferramenta de contraste na implementação.**

**Tipografia.** Fonte sem serifa legível, como **Inter** ou equivalente. Títulos curtos, texto de apoio confortável no celular, evitar caixa alta em frases longas.

**Imagens.** Fotografias reais da clínica e da equipe, bem iluminadas, em contexto natural. Evitar imagens genéricas (`O-02`).

**Ícones.** Conjunto simples e consistente. Ações importantes sempre com rótulo textual.

**Padrões de interface e acessibilidade**

- **Ação principal visível:** "Agendar consulta" fácil de achar e acessível em telas pequenas.
- **Datas simples:** dias próximos e horários em lista escaneável; evitar calendário grande se uma lista resolver.
- **Estados compreensíveis:** disponível, selecionado e indisponível diferenciados por texto ou forma, além da cor.
- **Formulários:** rótulos persistentes, instruções curtas, preenchimento automático quando adequado, erros específicos que preservam o conteúdo.
- **Acessibilidade (`D-20`):** contraste, foco visível por teclado, estrutura semântica, compatibilidade com leitores de tela, nunca depender só de cor.
- **Alvos de toque:** mínimo de 44 × 44 px.
- **Confirmação confiável:** após cada ação, informar o resultado e o próximo passo, com data, horário e endereço em destaque.

**Componentes do design system**

| Grupo | Componentes |
|---|---|
| Navegação | Cabeçalho público, menu mobile, navegação da área do paciente, navegação da área interna |
| Agendamento | Cartão de profissional, seletor de modalidade, seletor de data, opção de horário, resumo da consulta |
| Formulários | Campo de texto, telefone, seleção, consentimento, validação, mensagens de erro |
| Feedback | Aviso de sucesso, alerta, estado vazio com orientação, carregamento, falha recuperável |
| Agenda interna | Visão diária, filtros, cartão de consulta, status de check-in, busca rápida de paciente |

---

## 12. Arquitetura e tecnologia

**Stack recomendada (`D-18`)**

| Camada | Escolha |
|---|---|
| Front end e API | Next.js (App Router) + TypeScript + Tailwind CSS |
| Banco de dados | PostgreSQL (`D-09`) |
| ORM | Prisma (ou equivalente) |
| Autenticação interna | E-mail + senha com hash forte (argon2 ou bcrypt), sessão segura |
| E-mail transacional | Provedor `[A DEFINIR]` (ex.: Resend, Amazon SES) |
| CAPTCHA | Provedor `[A DEFINIR]` (ex.: Cloudflare Turnstile) |
| Hospedagem | `[A DEFINIR]`; preferir banco em região no Brasil quando disponível |

**Estrutura do front end (`D-19`)**

```
src/
  app/             rotas públicas, agendamento, paciente e área interna (+ app/api)
  components/      navegação, formulários, agenda e feedback
  design-system/   cores, tipografia, espaçamento e componentes reutilizáveis
  features/        booking, schedule, patient, reception, admin
```

**Endpoints principais (rascunho)**

| Método e rota | Uso | RF |
|---|---|---|
| `GET /api/especialidades` | Listar especialidades | RF-P02 |
| `GET /api/profissionais?especialidade=` | Listar profissionais | RF-P02 |
| `GET /api/horarios?profissional=&tipo=&de=&ate=` | Horários disponíveis | RF-P04 |
| `POST /api/reservas` | Reservar horário temporariamente | RN-02 |
| `POST /api/agendamentos` | Confirmar agendamento a partir da reserva | RF-P06/07 |
| `GET/PATCH/DELETE /api/gestao/:token` | Ver, remarcar, cancelar via link de gestão | RF-P08 |
| `/api/interno/*` | Operações da recepção, profissional e administração (autenticadas, por papel) | RF-R, RF-S, RF-A |

**Desempenho:** a listagem de horários deve responder de forma percebida como imediata no celular em conexão comum; meta tecnica `[A DEFINIR]` com testes reais.

---

## 13. Modelo de dados

**Convenções:** chaves `id` (UUID); datas em `timestamptz` (UTC); nomes de tabelas e colunas em português, minúsculas, com underscore; campos de auditoria `criado_em` e `atualizado_em` em todas as tabelas.

| Tabela | Campos principais | Fase |
|---|---|---|
| `clinica` | nome, endereço, telefone, instruções_chegada, texto_convenio, fuso_horario | 1 |
| `usuarios_internos` | nome, email (único), senha_hash, papel (`recepcao`/`profissional`/`admin`), ativo | 1 |
| `especialidades` | nome, slug, descricao, ativo | 1 |
| `profissionais` | usuario_id (opcional), nome_exibicao, registro_profissional, especialidade_id, foto_url, bio_curta, aceita_teleconsulta (padrão falso), ativo | 1 |
| `tipos_consulta` | nome, duracao_min, valor_particular (opcional), ativo | 1 |
| `profissional_tipos_consulta` | profissional_id, tipo_consulta_id, duracao_min e valor opcionais de sobreposição | 1 |
| `disponibilidades` | profissional_id, dia_semana (0–6), hora_inicio, hora_fim | 1 |
| `bloqueios` | profissional_id (nulo = clínica toda), inicio, fim, motivo | 1 |
| `responsaveis` | nome, cpf, telefone, email, parentesco | 1 |
| `pacientes` | nome, nascimento, telefone, email, cpf (opcional, único quando preenchido), responsavel_id (opcional) | 1 |
| `agendamentos` | paciente_id, profissional_id, tipo_consulta_id, inicio, fim, modalidade (padrão `presencial`), status, encaixe (padrão falso), origem (`online`/`recepcao`), motivo_consulta (opcional), remarcado_de_id (opcional), cancelado_por, motivo_cancelamento, token_gestao_hash, expira_em (para `reservada`) | 1 |
| `notificacoes` | agendamento_id, tipo, canal, destinatario, status, enviado_em, erro | 1 |
| `consentimentos` | paciente_id, finalidade, versao_texto, aceito_em | 1 |
| `regras_clinica` | chave, valor, descricao | 1 |
| `auditoria` | usuario_id, acao, entidade, entidade_id, antes, depois, em | 1 |
| `contas_paciente`, `dependentes` | acesso por código, vínculo com pacientes | 2 |
| `solicitacoes_bloqueio` | profissional_id, inicio, fim, motivo, status (`pendente`/`aprovada`/`recusada`/`cancelada`), solicitado_por_id, decidido_por_id, decidido_em, motivo_decisao, bloqueio_id | 2 |
| `convenios`, `paciente_convenios`, `lista_espera` | — | 3 |
| `pagamentos` | — | 4 |

**Garantia contra sobreposição (`RN-01`), PostgreSQL**

```sql
CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE agendamentos
  ADD CONSTRAINT sem_sobreposicao_por_profissional
  EXCLUDE USING gist (
    profissional_id WITH =,
    tstzrange(inicio, fim) WITH &&
  )
  WHERE (
    status IN ('reservada','agendada','confirmada','chegou','em_atendimento')
    AND encaixe = false
  );
```

**Reservas expiradas:** antes de criar uma reserva, a mesma transação remove as reservas expiradas (`status = 'reservada'` e `expira_em < now()`) daquele profissional e horário. Uma rotina periódica também limpa as demais.

**Link de gestão:** token aleatório longo; apenas o **hash** é armazenado (`token_gestao_hash`).

---

## 14. Segurança, privacidade e acessibilidade

| ID | Requisito |
|---|---|
| RNF-01 | **LGPD (Lei nº 13.709/2018).** Dados de saúde são sensíveis: coletar o mínimo (`D-15`), registrar consentimento (`consentimentos`), publicar política de privacidade, permitir correção e eliminação conforme a lei, designar o encarregado pelo tratamento de dados (`O-09`). Validar o texto legal com profissional jurídico. |
| RNF-02 | Todo o tráfego em **HTTPS**. Senhas com hash forte. Limite de tentativas de login. |
| RNF-03 | Controle de acesso por papel (Seção 5) aplicado no servidor, nunca só na interface. |
| RNF-04 | Logs de acesso e **auditoria** de ações internas (`RN-17`). |
| RNF-05 | Backups automáticos do banco e procedimento de restauração testado. |
| RNF-06 | Notificações sem dados clínicos (`RN-13`); links de gestão com token não adivinhável (`RN-18`). |
| RNF-07 | Proteção contra abuso: CAPTCHA, limite de requisições por IP e por contato (`D-22`). |
| RNF-08 | Acessibilidade WCAG 2.2 AA (`D-20`): contraste, foco visível, semântica, leitor de tela, sem depender só de cor. |
| RNF-09 | Retenção de dados: prazos `[A DEFINIR]` com a clínica e o jurídico (`O-09`). |
| RNF-10 | Prontuário longitudinal e receita digital seguem requisitos profissionais específicos e estão fora deste escopo (`D-10`). |
| RNF-11 | Relatórios pós-consulta são dados de saúde sensíveis: autorização por paciente/representante no servidor, rascunhos privados, trilha de auditoria de liberação e leitura, sem conteúdo em e-mails ou logs, e revisão de retenção, criptografia, backups e acesso antes da produção (`D-10`, `RNF-01`, `RNF-04`, `RNF-06`, `O-09`). |

---

## 15. Modelo de negócio, custos e operação

**Natureza do produto.** Ferramenta operacional da clínica. O retorno vem de mais consultas captadas, menos faltas e menos tempo de recepção gasto com tarefas manuais, não de receita direta do sistema.

**Modelo de cálculo do retorno** (valores `[A DEFINIR]` com a clínica):

```
retorno_mensal = (faltas_evitadas_por_mes × valor_medio_da_consulta)
               + (consultas_adicionais_captadas_por_mes × valor_medio_da_consulta)
               + (horas_de_recepcao_economizadas_por_mes × custo_hora_da_recepcao)

resultado_mensal = retorno_mensal − custo_mensal_de_operacao
```

**Categorias de custo** (todos os valores `[A DEFINIR]`):

| Categoria | Observação |
|---|---|
| Desenvolvimento | Horas das Fases 0 e 1; fases seguintes sob demanda |
| Domínio e certificado | Certificado HTTPS normalmente incluso na hospedagem |
| Hospedagem e banco de dados | Plano gerenciado conforme volume |
| E-mail transacional | Proporcional ao volume de agendamentos |
| WhatsApp/SMS | Só se adotado a partir da Fase 2 |
| Design e fotografia | Fotos reais da clínica e da equipe |
| Manutenção e suporte | Correções, atualizações de segurança, ajustes de regras |
| Jurídico | Revisão de política de privacidade e termos |

**Modelo de contratação / responsabilidade:** `[A DEFINIR]` (`O-10`): desenvolvimento por projeto, mensalidade de manutenção, ou projeto interno da própria clínica.

**Operação.** A clínica define quem administra o painel (regras, horários, bloqueios), quem opera a recepção e quem responde pelo suporte técnico. Responsável por LGPD: `O-09`.

---

## 16. Roteiro de execução

Estimativas para **um desenvolvedor**, **não são compromisso** e dependem do ritmo e das respostas da clínica (Seção 18).

| Fase | Duração estimada | Entregas | Critério de saída |
|---|---|---|---|
| 0 Fundamentos | ~2 semanas | Identidade visual, tokens, componentes essenciais, modelagem do banco | Design system básico e esquema do banco aprovados |
| 1 MVP | ~6 a 8 semanas | Itens da Fase 1 (Seção 6) | Critérios de aceite abaixo |
| 2 Relacionamento | ~4 a 6 semanas | Itens da Fase 2 | Aprovação da clínica após uso real do MVP |
| 3 e 4 | Sob demanda | Itens das Fases 3 e 4 | Necessidade validada |

**Ordem de construção dentro do MVP:** (1) modelagem e autenticação interna → (2) cadastros administrativos e disponibilidades → (3) geração de horários livres → (4) fluxo de agendamento do paciente → (5) e-mail de confirmação e link de gestão → (6) agenda da recepção, check-in e encaixe → (7) bloqueios, auditoria e acabamento.

**Critérios de aceite do MVP**

1. O paciente conclui um agendamento em celular, nos 6 passos, em até ~2 minutos.
2. Em teste de concorrência (ex.: 50 tentativas simultâneas no mesmo horário), **apenas 1** agendamento é criado.
3. Todos os estados de `RF-P09` foram implementados e testados.
4. O e-mail de confirmação chega com data, horário, endereço e link de gestão funcionando.
5. A recepção realiza agendamento assistido em até ~1 minuto.
6. Todas as regras `[CONFIGURÁVEL]` podem ser alteradas pelo painel sem mexer no código.
7. Navegação por teclado, contraste e leitor de tela verificados nas telas do fluxo principal.
8. Backup e restauração do banco testados.

---

## 17. Riscos

| ID | Risco | Mitigação |
|---|---|---|
| R-01 | Agendamento duplo no mesmo horário | Restrição no banco (`RN-01`), reserva temporária, teste de concorrência |
| R-02 | Vazamento de dados de saúde | Coleta mínima, sem dados clínicos em e-mails, HTTPS, controle por papel, auditoria, revisão jurídica |
| R-03 | Agendamentos falsos ou spam | CAPTCHA, limites, `RN-05` |
| R-04 | Baixa adoção pelos pacientes ou pela recepção | Fluxo curto, mobile-first, treino da recepção, acompanhar KPIs |
| R-05 | Aumento descontrolado de escopo (prontuário, pagamento etc.) | Fases e `D-10`; mudanças só via Registro de decisões |
| R-06 | Falha de entrega de e-mail | Confirmação também na tela, reenvio pela recepção, registro em `notificacoes` |
| R-07 | Dependência de uma única pessoa para desenvolver e manter | Documentação (este arquivo), código organizado por `features/`, backups |
| R-08 | Regras da clínica diferentes do assumido | Parâmetros em `regras_clinica`, validar `O-xx` antes de fechar o MVP |
| R-09 | Fotos e identidade visual atrasarem | Começar com placeholders do design system; substituir antes do lançamento |

---

## 18. Pendências abertas (dependem da clínica)

| ID | Pendência | Bloqueia |
|---|---|---|
| O-01 | Nome da clínica, logotipo e personalidade da marca | Identidade visual final |
| O-02 | Fotografias reais da clínica e da equipe | Página inicial, cartões de profissional |
| O-03 | Lista inicial de especialidades, profissionais, tipos de consulta, durações e valores | Cadastros e fluxo de agendamento |
| O-04 | Convênios aceitos e proporção de atendimentos por convênio (se alta, antecipar Fase 3) | Texto de orientação (`D-08`) e planejamento |
| O-05 | Horário de funcionamento, feriados e endereço com instruções de chegada | Disponibilidades, bloqueios, e-mail de confirmação |
| O-06 | Confirmação dos valores `[CONFIGURÁVEL]` (Seção 8) | Regras de negócio |
| O-07 | Política de faltas e cancelamentos tardios | `RN-07` |
| O-08 | Regra de janela para retorno | `RN-12` |
| O-09 | Encarregado de dados (LGPD), prazos de retenção, política de privacidade | Lançamento |
| O-10 | Modelo de contratação e responsabilidades de operação e suporte | Seção 15 |
| O-11 | Domínio, provedor de e-mail, hospedagem e provedor de CAPTCHA | Fase 1 |
| O-12 | Quantidade de usuários da recepção e dos profissionais | Dimensionamento e treinamento |

---

## 19. Glossário

| Termo | Definição |
|---|---|
| Clínica | A única organização atendida por este sistema (`D-01`). |
| Profissional | Quem atende na clínica (médico ou outro profissional de saúde) (`D-05`). |
| Paciente | Pessoa que recebe o atendimento. |
| Responsável | Adulto que agenda e responde por um paciente menor de 18 anos. |
| Recepção | Equipe interna que opera a agenda. |
| Administrador | Usuário interno que configura profissionais, horários, bloqueios e regras. |
| Agendamento | Registro de uma consulta marcada para um paciente, com um profissional, em data e hora. |
| Horário (slot) | Intervalo ofertável para agendamento, calculado conforme `RN-10`. |
| Disponibilidade | Janela semanal recorrente em que um profissional atende. |
| Bloqueio | Período em que não há atendimento (profissional ou clínica toda). |
| Tipo de consulta | Categoria do atendimento (ex.: primeira consulta, retorno), com duração e valor. |
| Modalidade | Presencial ou teleconsulta. |
| Reserva temporária | Retenção breve de um horário enquanto o paciente preenche os dados. |
| Link de gestão | Endereço único enviado por e-mail para ver, remarcar ou cancelar um agendamento. |
| Check-in | Registro da chegada do paciente pela recepção. |
| Encaixe | Agendamento fora da grade, autorizado por recepção ou administrador. |
| MVP | Primeira versão utilizável: Fase 1. |

---

## 20. Registro de alterações e reconciliação

### 20.1 Reconciliação com o guia visual e com o planejamento anterior

O guia visual (`Guia_visual_e_front_end_clinica.docx`) foi analisado integralmente. Estes pontos do planejamento inicial (feito em conversa) foram **ajustados para não contradizer o guia**; vale a versão deste documento:

| Tema | Planejamento anterior | Versão 1.0 (vigente) |
|---|---|---|
| Termo "médico" | "médico" como termo de sistema | "profissional" (`D-05`) |
| Login do paciente | Cadastro/login no MVP | Sem login no MVP; link de gestão; conta na Fase 2 (`D-04`) |
| Status "remarcado" | Listado como status | Removido; remarcação vincula novo agendamento (`D-14`) |
| Prontuário | Citado na fase 4 | Fora do escopo (`D-10`) |
| Pagamento online | Fase 3 | Fase 4, condicionado à validação (`D-07`) |
| Convênios | Fase 3 com carteirinha | Fase 3; no MVP só texto de orientação (`D-08`) |
| Teleconsulta | Fase 4 | Fase 4; seletor oculto no MVP (`D-06`) |
| Painel do médico | Fase 2 | Mantido na Fase 2 |
| Lembretes | Fase 2 | Mantido; confirmação imediata no MVP (`D-11`) |
| Check-in | Função da recepção | Recepção no MVP; online na Fase 3 |
| Avaliação do atendimento | Considerada | Fora do escopo atual |
| Busca por localização e avaliações públicas | Mencionadas | Fora do escopo (clínica única) |
| Back end | Node.js/Express separado | Next.js monolítico recomendado (`D-18`) |
| Estrutura de pastas | — | Estrutura do guia + `admin` (`D-19`) |
| Cronograma | Faixas de semanas | Fases 0 a 4 com estimativas (Seção 16) |

### 20.2 Registro de alterações

| Versão | Data | Alteração |
|---|---|---|
| 1.0 | 2026-12-06 | Criação do documento a partir do guia visual e do planejamento da conversa. |
| 1.1 | 2026-12-08 | D-10 atualizado por solicitação da responsável pelo produto: relatório pós-consulta com liberação exclusiva de médico, acesso do responsável legal para menores, auditoria, rascunho privado e exclusão de receita digital/prontuário completo. |

---

## Fontes

- Doctoralia — Panorama das Clínicas e Hospitais 2025, serviços online: https://pro.doctoralia.com.br/hubfs/Panorama-das-Clinicas-e-Hospitais-2025.pdf#page=43
- Doctoralia — Panorama das Clínicas e Hospitais 2025, acesso por dispositivo: https://pro.doctoralia.com.br/hubfs/Panorama-das-Clinicas-e-Hospitais-2025.pdf#page=59
- Doctoralia — Perfil do Paciente Digital 2025: https://pro.doctoralia.com.br/hubfs/Global%20Web%20Team%20Assets/BR/Ebooks/Infografico%20Perfil%20Paciente%20Digital%202025.pdf#page=1
- Padrão Digital de Governo — Acessibilidade: https://www.gov.br/ds/acessibilidade
- NHS Service Manual — Make the service simple to use: https://service-manual.nhs.uk/standards-and-technology/service-standard-points/4-make-the-service-simple-to-use
- GOV.UK Design System — Error message: https://design-system.service.gov.uk/components/error-message/
- Lei nº 13.709/2018 (LGPD)
