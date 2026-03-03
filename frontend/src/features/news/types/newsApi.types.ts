export type NewsApiArticle = {
  title: string | null
  description: string | null
  source: { name: string | null }
  publishedAt: string | null
}

export type NewsApiResponse = {
  status: string
  totalResults: number
  articles: NewsApiArticle[]
}
