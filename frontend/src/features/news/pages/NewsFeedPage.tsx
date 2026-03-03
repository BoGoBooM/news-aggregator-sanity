import { useState } from 'react'
import { NewsFilters } from '../components/NewsFilters'
import { NewsList } from '../components/NewsList'
import { useNews } from '../api/newsQueries'
import { useCmsConfig } from '../api/cmsQueries'
import type { Article } from '../types/news.types'
import { getTopicForTitle } from '../api/getArticleTopic'


export function NewsFeedPage() {
  const {
    data: news,
    isLoading: isNewsLoading,
    error: newsError,
  } = useNews()

  const {
    data: cmsConfig,
    isLoading: isCmsLoading,
    error: cmsError,
  } = useCmsConfig()

  const [search, setSearch] = useState('')
  const [selectedSource, setSelectedSource] = useState<string | 'all'>('all')
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest')

  const isLoading = isNewsLoading || isCmsLoading
  const error = newsError || cmsError

  let sortedArticles: Article[] = []
  let sources: string[] = []

  if (!isLoading && !error && news && cmsConfig) {
    const { allowedSources } = cmsConfig

    const newsFromAllowedSources = news.filter((article) =>
      allowedSources.includes(article.source),
    )

    sources = allowedSources

    const filteredBySearch = newsFromAllowedSources.filter((article) =>
      article.title.toLowerCase().includes(search.toLowerCase()),
    )

    const filteredArticles =
      selectedSource === 'all'
        ? filteredBySearch
        : filteredBySearch.filter(
          (article) =>
            article.source.toLowerCase() === selectedSource.toLowerCase(),
        )

    const articlesWithTopics = filteredArticles.map((article) => ({
      ...article,
      topic: getTopicForTitle(article.title, cmsConfig.topics) || undefined,
    }))

    sortedArticles = [...articlesWithTopics].sort((a, b) => {
      const aTime = new Date(a.publishedAt).getTime()
      const bTime = new Date(b.publishedAt).getTime()

      return sortOrder === 'newest' ? bTime - aTime : aTime - bTime
    })
  }

  return (
    <section className='space-y-6'>
      <NewsFilters
        search={search}
        onSearchChange={setSearch}
        selectedSource={selectedSource}
        onSourceChange={setSelectedSource}
        sources={sources}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
      />

      {isLoading && (
        <div className="flex justify-center items-center py-10">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-600 border-t-transparent" />
        </div>
      )}

      {!isLoading && error && (
        <div className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          Failed to load news. {error.message}
        </div>
      )}

      {!isLoading && !error && sortedArticles.length === 0 && (
        <div className="text-sm text-slate-400">No articles found.</div>
      )}

      {!isLoading && !error && sortedArticles.length > 0 && (
        <NewsList articles={sortedArticles} />
      )}
    </section>
  )
} 