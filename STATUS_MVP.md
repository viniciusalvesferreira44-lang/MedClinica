# Estado do sistema

**Atualizado em:** 08/12/2026  
**Base desta revisão:** leitura estática do código e da documentação. O site não foi iniciado e não foram executados testes nesta revisão.

## Funcionalidades presentes no código

- Site público com especialidades, profissionais, contato da clínica e atalho para agendamento.
- Agendamento online presencial, com reserva temporária de horário, confirmação por e-mail e link para consultar, remarcar ou cancelar.
- Acesso de pacientes por código de uso único enviado ao e-mail associado a um cadastro; portal com próximas consultas, histórico, dados e dependentes.
- Acesso interno por e-mail e senha, com papéis distintos para recepção, profissional e administração.
- Agenda da recepção e do profissional, gestão de horários, bloqueios, tipos de consulta, usuários e regras da clínica.
- Relatórios administrativos de operação, auditoria e lembretes configuráveis.
- Relatório pós-consulta com resumo, conduta e medicações, criado no atendimento concluído e liberado por médico com CRM.
- Portal restrito ao paciente adulto titular ou ao responsável legal cadastrado quando o paciente é menor. Acesso aos relatórios é registrado na auditoria.

## Limites funcionais conhecidos

- O agendamento online é presencial. A teleconsulta pode aparecer no perfil de um profissional, mas precisa ser combinada com a recepção.
- O relatório não é prontuário longitudinal nem receita digital. É um texto redigido pelo médico, sem anexos e sem envio por e-mail.
- Para menores, o cadastro guarda separadamente o e-mail do paciente e o do responsável legal; o endereço do responsável recebe o código de acesso aos relatórios liberados.
- O acesso do paciente depende de um cadastro vinculado ao e-mail informado; o portal não substitui o agendamento público.
- O projeto está configurado para uma clínica e uma unidade.

## Antes de disponibilizar para pacientes

- Configurar e validar o provedor de e-mail, domínio público, banco gerenciado e chaves de produção.
- Aplicar a migration de relatórios no banco de destino e gerar o cliente Prisma atualizado.
- Confirmar com a clínica os dados públicos, profissionais, registros, horários, preços, políticas e textos de convênio.
- Fazer uma revisão funcional e visual em navegador, incluindo celular, teclado e leitor de tela.
- Executar as verificações de qualidade do projeto e testar os fluxos com dados de demonstração.
- Configurar cópias de segurança e comprovar a restauração do banco.
- Revisar privacidade, retenção e acesso a dados com a clínica antes de uso real.
- Confirmar criptografia de dados e backups no provedor do banco; os textos dos relatórios ficam armazenados no banco da aplicação.

## Regras dos relatórios

- Só o médico responsável pelo atendimento concluído pode salvar e liberar o relatório; a ação exige CRM cadastrado.
- Editar um relatório já liberado o recolhe do portal até uma nova liberação médica.
- Pacientes menores não têm acesso ao relatório pela própria conta. O responsável legal cadastrado consulta pelo próprio e-mail de acesso.
- Notificações por e-mail não incluem texto clínico; o relatório fica disponível dentro do portal.
