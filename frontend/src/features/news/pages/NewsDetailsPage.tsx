import { useLocation, useNavigate } from 'react-router-dom'
import { Article } from '../types/news.types'

type LocationState = {
  article: Article
}

export function NewsDetailsPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const state = location.state as LocationState | null

  if (!state?.article) {
    return (
      <div className='px-6 py-8 text-red-400'>
        Article not found
      </div>
    )
  }

  const { title, description, source, publishedAt, topic } = state.article
  const date = new Date(publishedAt).toLocaleDateString()

  return (
    <section className='mx-auto max-w-3xl space-y-6'>
      <button
        type='button'
        onClick={() => navigate(-1)}
        className='inline-flex items-center text-sm text-slate-300 hover:text-white'
      >
        &larr; Back to news
      </button>

      <article className='rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg'>
        <header className='space-y-2 border-b border-slate-800 pb-4'>
          <p className='text-xs uppercase tracking-wide text-slate-400'>
            {source}
          </p>

          {topic && (
            <span className='inline-flex rounded-full bg-slate-800 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-slate-200'>
              {topic}
            </span>
          )}

          <h1 className='text-2xl font-semibold leading-snug'>
            {title}
          </h1>
          
          <p className='text-xs text-slate-400'>{date}</p>
        </header>

        <div className='pt-4 text-sm leading-relaxed text-slate-200'>
          {description || 'No description available for this article.'}
        </div>
      </article>
    </section>
  )
}