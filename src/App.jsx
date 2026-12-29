import { useEffect, useState } from 'react'
import { clinica, registro, zap } from './dados.js'
import { grupos, tratamentos, perguntas, prevencao, urgencias } from './conteudo.js'

const menu = [['', 'Início'], ['tratamentos', 'Tratamentos'], ['primeira-consulta', 'Primeira consulta'], ['prevencao', 'Prevenção'], ['urgencias', 'Urgências'], ['duvidas', 'Dúvidas'], ['contato', 'Contato']]
const fora = { target: '_blank', rel: 'noopener noreferrer' }
const mapa = encodeURIComponent(clinica.endereco)

function Zap({ msg, className = 'btn', children }) {
  return <a className={className} href={zap(msg)} {...fora}>{children}</a>
}
function Capa({ sobre, titulo, texto }) {
  return <section className="capa"><div className="caixa"><p className="olho">{sobre}</p><h1>{titulo}</h1><p className="lead">{texto}</p></div></section>
}
function Chamada({ msg }) {
  return (
    <section className="chamada"><div className="caixa">
      <div><h2>Vamos cuidar do seu sorriso?</h2><p>Agende sua avaliação pelo WhatsApp.</p></div>
      <Zap msg={msg} className="btn claro">Agendar avaliação</Zap>
    </div></section>
  )
}
function Lista({ itens }) {
  return <ul className="checks">{itens.map((x) => <li key={x}>{x}</li>)}</ul>
}
function Blocos({ itens }) {
  return <div className="grade g2">{itens.map(([a, l]) => <article className="cartao" key={a}><h3>{a}</h3><Lista itens={l} /></article>)}</div>
}
function Cartoes({ lista }) {
  return <div className="grade g3">{lista.map((t) => <a key={t.id} className="cartao link area" href={`#/tratamento/${t.id}`}><h3>{t.nome}</h3><p>{t.resumo}</p><span>Saiba mais →</span></a>)}</div>
}
function Perguntas({ n }) {
  return perguntas.slice(0, n).map(([p, r]) => <details key={p}><summary>{p}</summary><p>{r}</p></details>)
}
function Passos() {
  return (
    <ol className="grade g3 passos">
      <li><h3>Acolhimento</h3><p>Conversa sobre o que você procura e seu histórico de saúde.</p></li>
      <li><h3>Avaliação</h3><p>Exame clínico e, se necessário, exames de imagem.</p></li>
      <li><h3>Planejamento</h3><p>Opções e etapas explicadas antes de começar.</p></li>
    </ol>
  )
}

function Inicio() {
  return (
    <>
      <section className="hero"><div className="caixa duas">
        <div>
          <p className="olho">Flamboyant · Campos dos Goytacazes</p>
          <h1>Seu sorriso com <em>cuidado e elegância</em></h1>
          <p className="lead">Odontologia da prevenção à estética, com atenção individual a cada paciente.</p>
          <p className="botoes"><Zap>Agendar avaliação</Zap><a className="btn linha" href="#/tratamentos">Ver tratamentos</a></p>
          <p className="registro">{clinica.dentista} · Cirurgiã-dentista · {registro}</p>
        </div>
        <img className="placa" src="placa.jpg" alt={`Logotipo dourado de ${clinica.nome}`} />
      </div></section>

      <section><div className="caixa">
        <p className="olho">Acesso rápido</p><h2>Como podemos ajudar?</h2>
        <div className="atalhos">
          {[['primeira-consulta', 'É minha primeira vez', 'Veja como funciona.'], ['urgencias', 'Tive uma urgência', 'O que fazer agora.'], ['prevencao', 'Quero prevenir', 'Cuidados em casa.'], ['duvidas', 'Tenho dúvidas', 'Respostas rápidas.']].map(([r, a, b]) => <a key={r} className="cartao link" href={`#/${r}`}><h3>{a}</h3><p>{b}</p><span>Abrir →</span></a>)}
        </div>
      </div></section>

      <section className="suave"><div className="caixa">
        <p className="olho">Tratamentos</p><h2>Cuidado completo</h2>
        <Cartoes lista={['clinica-geral', 'estetica', 'clareamento', 'aparelho', 'implante', 'odontopediatria'].map((id) => tratamentos.find((t) => t.id === id))} />
        <p><a className="btn linha" href="#/tratamentos">Ver todos os tratamentos</a></p>
      </div></section>

      <section><div className="caixa"><p className="olho">Atendimento</p><h2>Do primeiro contato ao plano de cuidado</h2><Passos /></div></section>
      <section className="suave"><div className="caixa estreita"><h2>Perguntas frequentes</h2><Perguntas n={4} /></div></section>
      <Chamada />
    </>
  )
}

function Tratamentos() {
  return (
    <>
      <Capa sobre="Tratamentos" titulo="Conheça os tratamentos" texto="A indicação é sempre feita em avaliação individual." />
      {grupos.map((g) => <section key={g.id}><div className="caixa"><h2>{g.nome}</h2><Cartoes lista={tratamentos.filter((t) => t.grupo === g.id)} /></div></section>)}
      <Chamada />
    </>
  )
}

function Tratamento({ t }) {
  return (
    <>
      <Capa sobre="Tratamento" titulo={t.nome} texto={t.resumo} />
      <section><article className="caixa estreita">
        <a href="#/tratamentos">← Todos os tratamentos</a>
        <h2>O que é</h2><p>{t.oque}</p>
        <h2>Quando procurar</h2><Lista itens={t.indicado} />
        <h2>Etapas</h2><ol className="grade g3 passos">{t.etapas.map((x) => <li key={x}><p>{x}</p></li>)}</ol>
        <h2>Cuidados</h2><Lista itens={t.cuidados} />
        <p className="alerta">Informação geral. Indicações, riscos e resultados variam e são explicados na avaliação.</p>
      </article></section>
      <Chamada msg={`Olá! Tenho interesse em ${t.nome.toLowerCase()}.`} />
    </>
  )
}

function Primeira() {
  return (
    <>
      <Capa sobre="Primeira consulta" titulo="O que esperar" texto="Saber o que vai acontecer deixa tudo mais tranquilo." />
      <section><div className="caixa"><h2>Passo a passo</h2><Passos /></div></section>
      <section className="suave"><div className="caixa estreita"><h2>O que levar</h2><Lista itens={['Documento com foto', 'Exames e radiografias anteriores', 'Lista de medicamentos em uso', 'Informação sobre alergias e doenças', 'Suas dúvidas anotadas']} /></div></section>
      <Chamada msg="Olá! Gostaria de agendar minha primeira consulta." />
    </>
  )
}

function Prevencao() {
  return <><Capa sobre="Prevenção" titulo="Cuidados em casa" texto="Orientações gerais para manter a boca saudável." /><section><div className="caixa"><Blocos itens={prevencao} /></div></section><Chamada /></>
}
function Urgencias() {
  return <><Capa sobre="Urgências" titulo="O que fazer agora" texto="Primeiros cuidados até o atendimento. Confirme a disponibilidade pelo WhatsApp." /><section><div className="caixa"><Blocos itens={urgencias} /><p className="alerta">Sangramento que não para, pancada forte na cabeça, desmaio ou falta de ar: ligue 192 (SAMU).</p></div></section><Chamada msg="Olá! Estou com uma urgência odontológica." /></>
}
function Duvidas() {
  return <><Capa sobre="Dúvidas" titulo="Perguntas frequentes" texto="Se a sua não estiver aqui, envie pelo WhatsApp." /><section><div className="caixa estreita"><Perguntas /></div></section><Chamada /></>
}

function Contato() {
  function enviar(e) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    window.open(zap(`Olá! Meu nome é ${d.get('nome')}. Gostaria de agendar: ${d.get('assunto')}. Período preferido: ${d.get('periodo')}.`), '_blank', 'noopener')
  }
  return (
    <>
      <Capa sobre="Contato" titulo="Agende sua avaliação" texto="Preencha e envie pelo WhatsApp." />
      <section><div className="caixa duas topo-alinhado">
        <form className="cartao" onSubmit={enviar}>
          <label>Seu nome<input name="nome" required maxLength="60" autoComplete="name" /></label>
          <label>Assunto<select name="assunto"><option>Avaliação geral</option>{tratamentos.map((t) => <option key={t.id}>{t.nome}</option>)}</select></label>
          <label>Período preferido<select name="periodo"><option>manhã</option><option>tarde</option></select></label>
          <button className="btn">Enviar pelo WhatsApp</button>
        </form>
        <div>
          <h2>Onde estamos</h2><p>{clinica.endereco}</p><p>WhatsApp: <a href={zap()} {...fora}>{clinica.telefone}</a></p>
          <iframe title="Mapa" src={`https://www.google.com/maps?q=${mapa}&output=embed`} loading="lazy" />
          <p><a className="btn linha" href={`https://www.google.com/maps/search/?api=1&query=${mapa}`} {...fora}>Abrir no Google Maps</a></p>
        </div>
      </div></section>
    </>
  )
}

const rota = () => window.location.hash.replace(/^#\/?/, '')
const paginas = { tratamentos: Tratamentos, 'primeira-consulta': Primeira, prevencao: Prevencao, urgencias: Urgencias, duvidas: Duvidas, contato: Contato }

export default function App() {
  const [caminho, setCaminho] = useState(rota)
  const [aberto, setAberto] = useState(false)
  useEffect(() => {
    const mudar = () => { setCaminho(rota()); setAberto(false); window.scrollTo({ top: 0, behavior: 'instant' }) }
    window.addEventListener('hashchange', mudar)
    return () => window.removeEventListener('hashchange', mudar)
  }, [])

  const [pagina, id] = caminho.split('/')
  const t = pagina === 'tratamento' ? tratamentos.find((x) => x.id === id) : undefined
  const atual = t ? 'tratamentos' : paginas[pagina] ? pagina : ''
  const titulo = t?.nome ?? (atual && menu.find(([m]) => m === atual)[1])
  useEffect(() => { document.title = titulo ? `${titulo} | ${clinica.nome}` : `${clinica.nome} | Dentista em Campos dos Goytacazes` }, [titulo])
  const Pagina = paginas[atual] ?? Inicio

  return (
    <>
      <header><div className="caixa topo">
        <a className="marca" href="#/"><img src="monograma.jpg" alt="" /><span><b>Anna Karolina Paes</b><small>Odontologia</small></span></a>
        <button id="menu" aria-expanded={aberto} aria-controls="nav" onClick={() => setAberto(!aberto)}>Menu</button>
        <nav id="nav" aria-label="Principal">{menu.map(([m, n]) => <a key={n} href={`#/${m}`} aria-current={m === atual ? 'page' : undefined}>{n}</a>)}</nav>
      </div></header>
      <main>{t ? <Tratamento key={t.id} t={t} /> : <Pagina />}</main>
      <footer>
        <div className="caixa colunas3">
          <div><b>{clinica.nome}</b><p>{clinica.dentista} · Cirurgiã-dentista<br />{registro}</p></div>
          <div><b>Contato</b><p><a href={zap()} {...fora}>{clinica.telefone}</a>{clinica.instagram && <><br /><a href={clinica.instagram} {...fora}>Instagram</a></>}</p></div>
          <div><b>Endereço</b><p>{clinica.endereco}</p></div>
        </div>
        <p className="caixa aviso">Conteúdo informativo. Não substitui a consulta.</p>
      </footer>
      <Zap className="flutua">WhatsApp</Zap>
    </>
  )
}
