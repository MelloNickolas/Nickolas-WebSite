import { useEffect, useState, type ComponentProps } from 'react'
import Markdown, { defaultUrlTransform, type Components } from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import rehypeSanitize from 'rehype-sanitize'
import remarkGfm from 'remark-gfm'
import styles from './Readme.module.css'

/*
  README do projeto, buscado direto do GitHub quando a pessoa abre a aba: editou no repositório,
  o portfólio já mostra a versão nova. Este arquivo é carregado sob demanda (React.lazy), então a
  biblioteca de markdown só baixa quando alguém abre a aba.
*/

const DONO = 'MelloNickolas'
const cache = new Map<string, string>()

type Estado = { tipo: 'carregando' } | { tipo: 'ok'; texto: string } | { tipo: 'erro' }

// "https://github.com/MelloNickolas/Tarefa360" → "Tarefa360"
const nomeRepo = (github: string) => github.replace(/\/+$/, '').split('/').pop() ?? ''

/* Caminhos relativos do README (imagens, links para outros arquivos) passam a apontar para o GitHub. */
function urlDoRepo(repo: string) {
  return (url: string, chave: string) => {
    if (/^(https?:|mailto:|#)/i.test(url)) return defaultUrlTransform(url)
    const caminho = url.replace(/^\.?\//, '')
    const absoluta =
      chave === 'src'
        ? `https://raw.githubusercontent.com/${DONO}/${repo}/HEAD/${caminho}`
        : `https://github.com/${DONO}/${repo}/blob/HEAD/${caminho}`
    return defaultUrlTransform(absoluta)
  }
}

/* Os títulos do README descem dois níveis: o título do painel já é o h2. */
const titulo =
  (Tag: 'h3' | 'h4' | 'h5' | 'h6') =>
  ({ node: _node, ...props }: ComponentProps<'h1'> & { node?: unknown }) => <Tag {...props} />

const COMPONENTES: Components = {
  h1: titulo('h3'),
  h2: titulo('h4'),
  h3: titulo('h5'),
  h4: titulo('h6'),
  // links externos abrem em outra aba; âncoras internas do README não funcionam aqui, então somem
  a: ({ node: _node, href, children, ...props }) =>
    href?.startsWith('#') ? (
      <span>{children}</span>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    ),
  img: ({ node: _node, alt, ...props }) => <img alt={alt ?? ''} loading="lazy" {...props} />,
  // tabelas largas rolam para o lado sem estourar o painel
  table: ({ node: _node, ...props }) => (
    <div className={styles.tabela}>
      <table {...props} />
    </div>
  ),
}

function Readme({ github }: { github: string }) {
  const repo = nomeRepo(github)
  const [estado, setEstado] = useState<Estado>(() => {
    const salvo = cache.get(repo)
    return salvo ? { tipo: 'ok', texto: salvo } : { tipo: 'carregando' }
  })
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    if (cache.has(repo)) return
    const controle = new AbortController()
    fetch(`https://raw.githubusercontent.com/${DONO}/${repo}/HEAD/README.md`, { signal: controle.signal })
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((texto) => {
        cache.set(repo, texto)
        setEstado({ tipo: 'ok', texto })
      })
      .catch((erro: unknown) => {
        if (erro instanceof DOMException && erro.name === 'AbortError') return
        setEstado({ tipo: 'erro' })
      })
    return () => controle.abort()
  }, [repo, tentativa])

  if (estado.tipo === 'carregando') {
    return (
      <div className={styles.carregando} role="status">
        <span className={styles.linha} />
        <span className={styles.linha} />
        <span className={styles.linha} />
        <span className={styles.oculto}>Carregando o README…</span>
      </div>
    )
  }

  if (estado.tipo === 'erro') {
    return (
      <div className={styles.erro} role="alert">
        <p>Não deu para carregar o README agora.</p>
        <div>
          <button
            type="button"
            onClick={() => {
              setEstado({ tipo: 'carregando' })
              setTentativa((n) => n + 1)
            }}
          >
            Tentar de novo
          </button>
          <a href={github} target="_blank" rel="noopener noreferrer">
            Ler no GitHub ↗
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.readme}>
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSanitize]}
        urlTransform={urlDoRepo(repo)}
        components={COMPONENTES}
      >
        {estado.texto}
      </Markdown>
    </div>
  )
}

export default Readme
