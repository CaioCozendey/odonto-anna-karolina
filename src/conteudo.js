// Textos informativos gerais. A dentista deve confirmar a lista de serviços e revisar tudo.
export const grupos = [
  { id: 'saude', nome: 'Saúde bucal' },
  { id: 'reabilitacao', nome: 'Reabilitação' },
  { id: 'estetica', nome: 'Estética e alinhamento' },
]
const t = (id, grupo, nome, resumo, oque, indicado, etapas, cuidados) => ({ id, grupo, nome, resumo, oque, indicado, etapas, cuidados })
export const tratamentos = [
  t('clinica-geral', 'saude', 'Clínica geral', 'Consultas, limpeza e prevenção.', 'É a porta de entrada do cuidado: exame da boca, limpeza e orientação de higiene.', ['Fazer revisão periódica', 'Sangramento, sensibilidade ou mau hálito', 'Não saber por onde começar'], ['Conversa e exame clínico', 'Exames de imagem, se necessários', 'Plano de tratamento explicado'], ['Escovar após as refeições com creme dental com flúor', 'Usar fio dental todos os dias']),
  t('periodontia', 'saude', 'Periodontia', 'Cuidado com as gengivas.', 'Trata as doenças da gengiva e dos tecidos que sustentam os dentes, como gengivite e periodontite.', ['Gengiva vermelha, inchada ou que sangra', 'Dentes que parecem mais longos ou moles', 'Mau hálito persistente'], ['Avaliação da gengiva', 'Remoção de placa e tártaro', 'Retornos de manutenção'], ['Caprichar no fio dental', 'Evitar o cigarro', 'Comparecer aos retornos']),
  t('canal', 'saude', 'Endodontia (canal)', 'Tratamento da parte interna do dente.', 'O tratamento de canal remove a polpa inflamada ou infectada e permite, em muitos casos, manter o dente natural.', ['Dor forte ou que aparece sozinha', 'Sensibilidade prolongada ao quente ou frio', 'Escurecimento do dente ou inchaço'], ['Diagnóstico com radiografia', 'Anestesia e limpeza dos canais', 'Preenchimento e restauração final'], ['Não mastigar do lado tratado até a restauração definitiva', 'Voltar para concluir o tratamento']),
  t('cirurgia', 'saude', 'Cirurgia e extração', 'Extrações, inclusive avaliação de sisos.', 'Procedimentos cirúrgicos na boca, como a extração de dentes que não podem ser mantidos.', ['Siso sem espaço ou inflamado', 'Dente muito destruído', 'Indicação ortodôntica ou protética'], ['Avaliação e radiografia', 'Procedimento com anestesia local', 'Orientações e retorno'], ['Seguir a medicação prescrita', 'Evitar bochechos fortes e canudo nas primeiras horas', 'Procurar a dentista se houver sangramento que não para ou febre']),
  t('restauradora', 'reabilitacao', 'Dentística restauradora', 'Restaurações em dentes com cárie ou fratura.', 'Recupera a forma e a função de dentes com cárie, desgaste ou pequenas fraturas.', ['Cárie', 'Restauração antiga com falhas', 'Dente lascado'], ['Exame do dente', 'Remoção do tecido comprometido', 'Restauração, ajuste e polimento'], ['Evitar morder objetos duros', 'Revisar as restaurações periodicamente']),
  t('implante', 'reabilitacao', 'Implantodontia', 'Reposição de dentes perdidos com implantes.', 'O implante funciona como uma raiz artificial que recebe uma coroa ou prótese.', ['Perda de um ou mais dentes', 'Prótese que se solta com facilidade'], ['Avaliação clínica e exames de imagem', 'Instalação do implante', 'Período de cicatrização e colocação da prótese'], ['Higiene rigorosa ao redor do implante', 'Retornos de acompanhamento']),
  t('protese', 'reabilitacao', 'Prótese dentária', 'Coroas, pontes e próteses removíveis.', 'Substitui ou reconstrói dentes, devolvendo mastigação e estética.', ['Dentes ausentes', 'Dentes muito destruídos'], ['Planejamento', 'Moldagem ou escaneamento', 'Provas, ajustes e entrega'], ['Limpar a prótese todos os dias', 'Voltar se machucar ou ficar folgada']),
  t('estetica', 'estetica', 'Estética dental', 'Cor, forma e harmonia do sorriso.', 'Reúne procedimentos para melhorar a aparência dos dentes, sempre respeitando a saúde da boca.', ['Dentes manchados', 'Desejo de ajustar forma ou pequenos espaços'], ['Avaliação da saúde bucal', 'Conversa sobre expectativas', 'Planejamento e execução'], ['Manter limpeza em dia', 'Evitar usar os dentes como ferramenta']),
  t('aparelho', 'estetica', 'Ortodontia (aparelho)', 'Alinhamento dos dentes e da mordida.', 'Usa aparelhos para mover os dentes de forma gradual, melhorando o alinhamento e o encaixe.', ['Dentes apinhados ou separados', 'Mordida que não encaixa bem'], ['Documentação ortodôntica', 'Instalação do aparelho', 'Manutenções periódicas e contenção'], ['Higienizar bem ao redor do aparelho', 'Evitar alimentos duros e pegajosos', 'Não faltar às manutenções']),
  t('clareamento', 'estetica', 'Clareamento dental', 'Dentes mais claros, com acompanhamento.', 'Uso de agentes clareadores sob orientação profissional. O resultado varia e não altera a cor de restaurações e próteses.', ['Dentes amarelados ou manchados'], ['Avaliação de dentes e gengivas', 'Escolha da técnica', 'Aplicação acompanhada'], ['Informar sensibilidade', 'Não usar clareadores por conta própria']),
  t('odontopediatria', 'saude', 'Odontopediatria', 'Cuidado com o sorriso das crianças.', 'Acompanhamento da saúde bucal na infância, com prevenção e orientação aos responsáveis.', ['Nascimento dos primeiros dentes', 'Revisão periódica', 'Dor, cárie ou queda com batida nos dentes'], ['Conversa com os responsáveis', 'Exame no ritmo da criança', 'Orientação de higiene e alimentação'], ['Um adulto deve ajudar na escovação', 'Evitar açúcar com frequência']),
]

export const perguntas = [
  ['De quanto em quanto tempo devo ir ao dentista?', 'Depende da sua saúde bucal. A dentista indica o intervalo após a avaliação.'],
  ['Como faço para agendar?', 'Pelo WhatsApp. O formulário da página de contato já monta a mensagem.'],
  ['Tenho medo de dentista. O que faço?', 'Avise no agendamento, para que cada passo seja explicado no seu ritmo.'],
  ['Aceitam convênio e quais as formas de pagamento?', 'Consulte pelo WhatsApp.'],
  ['Atendem crianças?', 'Confirme pelo WhatsApp e informe a idade da criança.'],
  ['O que devo informar antes de um procedimento?', 'Doenças, alergias, medicamentos em uso, gravidez ou amamentação.'],
]
export const prevencao = [
  ['Escovação', ['Ao menos duas vezes ao dia, inclusive antes de dormir', 'Creme dental com flúor', 'Movimentos suaves até a linha da gengiva']],
  ['Fio dental', ['Todos os dias', 'Contornando cada dente, sem machucar a gengiva']],
  ['Alimentação', ['Reduzir a frequência de açúcar', 'Preferir água', 'Evitar morder objetos e alimentos muito duros']],
  ['Crianças', ['Higiene desde o primeiro dente', 'Supervisão de um adulto']],
  ['Aparelho e prótese', ['Usar passa-fio ou escova interdental', 'Limpar a prótese todos os dias']],
  ['Revisões', ['Comparecer no intervalo indicado', 'Procurar antes se houver dor ou sangramento']],
]
export const urgencias = [
  ['Dente permanente saiu na pancada', ['Segure pela coroa, sem esfregar a raiz', 'Leve em leite ou soro fisiológico', 'Vá ao dentista de imediato, de preferência em até uma hora']],
  ['Dente quebrado', ['Enxágue a boca com água', 'Guarde o fragmento em soro ou leite', 'Agende atendimento no mesmo dia']],
  ['Dor de dente forte', ['Não coloque remédio sobre o dente ou a gengiva', 'Não se automedique com antibiótico', 'Procure avaliação o quanto antes']],
  ['Inchaço no rosto', ['Procure atendimento sem demora', 'Com febre, dificuldade para engolir ou respirar, vá à emergência ou ligue 192']],
]
