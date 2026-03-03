import { Link } from 'react-router-dom'
import { Article } from '../types/news.types'

type NewsListProps = {
  articles: Article[]
}

export function NewsList({ articles }: NewsListProps) {
  return (
    <section className='space-y-4'>
      {articles.map((article) => (
        <Link
          key={article.id}
          to={`/article/${article.id}`}
          state={{ article }}
          className='block'
        >
          <article
            className='border border-slate-800 rounded-lg p-4 hover:border-slate-600 transition'
          >
            <div className='flex items-center justify-between mb-2'>
              <div className="flex flex-col gap-1">
                <h2 className='font-semibold'>{article.title}</h2>
                {article.topic && (
                  <span className='inline-flex w-fit rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-200'>
                    {article.topic}
                  </span>
                )}
              </div>

              <span className='text-xs text-slate-400'>{article.publishedAt}</span>
            </div>
            <p className='text-sm text-slate-300 mb-2'>
              {article.description}
            </p>

            <span className='text-xs uppercase tracking-wide text-slate-400'>
              {article.source}
            </span>
          </article>
        </Link>
      ))}
    </section>
  )
}