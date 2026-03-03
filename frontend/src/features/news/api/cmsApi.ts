import { CmsConfig } from "../types/cms.types"

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID
const dataset = import.meta.env.VITE_SANITY_DATASET

const SANITY_API_URL = `https://${projectId}.api.sanity.io/v2021-10-21/data/query/${dataset}`

const QUERY = encodeURIComponent(`{
  "allowedSources": *[_type == "allowedSource"].name,
  "topics": *[_type == "topic"]{
    name,
    keywords
  }
}`)

export async function fetchCmsConfig(): Promise<CmsConfig> {
  const url = `${SANITY_API_URL}?query=${QUERY}`

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Sanity response status: ${response.status}`)
  }

  const { result } = await response.json()

  return result as CmsConfig
}