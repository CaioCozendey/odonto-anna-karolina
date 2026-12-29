// ===== Edite aqui os dados =====
export const clinica = {
  nome: 'Anna Karolina Paes Odontologia',
  dentista: 'Anna Karolina Paes',
  cro: '', // OBRIGATÓRIO antes de publicar, ex.: 'CRO-RJ 00000'
  whatsapp: '5522997281477',
  telefone: '(22) 99728-1477',
  endereco: 'R. Pedro Marins, 295, Flamboyant, Campos dos Goytacazes - RJ, 28015-180',
  instagram: '', // cole o link para aparecer no site
}
export const registro = clinica.cro || 'CRO: preencher antes de publicar'
export const zap = (msg = 'Olá! Vim pelo site e gostaria de agendar uma avaliação.') => `https://wa.me/${clinica.whatsapp}?text=${encodeURIComponent(msg)}`
