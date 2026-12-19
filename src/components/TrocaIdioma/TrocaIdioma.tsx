import { useIdioma, type Idioma } from '../../i18n/idioma'

const OPCOES: { id: Idioma; sigla: string; nome: string }[] = [
  { id: 'pt', sigla: 'PT', nome: 'Português' },
  { id: 'en', sigla: 'EN', nome: 'English' },
]

/* PT | EN. O visual vem de quem usa (className): o menu do topo e a barra da página de projetos. */
function TrocaIdioma({ className }: { className?: string }) {
  const { idioma, trocar, t } = useIdioma()
  return (
    <div className={className} role="group" aria-label={t('Idioma', 'Language')}>
      {OPCOES.map((o, i) => (
        <span key={o.id} style={{ display: 'contents' }}>
          {i > 0 && <span aria-hidden="true">|</span>}
          <button
            type="button"
            lang={o.id === 'pt' ? 'pt-BR' : 'en'}
            aria-pressed={idioma === o.id}
            title={o.nome}
            onClick={() => idioma !== o.id && trocar(o.id)}
          >
            {o.sigla}
          </button>
        </span>
      ))}
    </div>
  )
}

export default TrocaIdioma
