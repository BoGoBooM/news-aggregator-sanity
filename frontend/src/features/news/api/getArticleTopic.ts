import { CmsTopic } from "../types/cms.types";

export function getTopicForTitle(title: string, topics: CmsTopic[]): string | null {
  const lowerTitle = title.toLowerCase()

  for (const topic of topics) {
    for (const keyword of topic.keywords) {
      if (lowerTitle.includes(keyword.toLowerCase())) {
        return topic.name
      }
    }
  }

  return null
}