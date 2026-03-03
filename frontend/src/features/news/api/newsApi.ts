import type { Article } from '../types/news.types'
import { NewsApiArticle } from '../types/newsApi.types';

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const BASE_URL = 'https://newsapi.org/v2/everything';

export async function fetchNews(): Promise<Article[]> {
  const url = new URL(BASE_URL)

  url.searchParams.set('q', 'Apple')
  url.searchParams.set('sortBy', 'publishedAt')
  url.searchParams.set('pageSize', '20')
  url.searchParams.set('apiKey', API_KEY)

  const response = await fetch(url.toString())

  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`)
  }

  const data = await response.json()

  return data.articles.map((item: NewsApiArticle, index: number): Article => ({
    id: index,
    title: item.title ?? 'No title',
    description: item.description ?? '',
    source: item.source?.name ?? 'Unknown',
    publishedAt: item.publishedAt ?? ''
  }))
}
