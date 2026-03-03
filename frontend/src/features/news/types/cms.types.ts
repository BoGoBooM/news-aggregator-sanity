export type CmsTopic = {
  name: string,
  keywords: string[]
}

export type CmsConfig = {
  allowedSources: string[]
  topics: CmsTopic[]
}
