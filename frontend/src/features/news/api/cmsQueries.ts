import { useQuery } from "@tanstack/react-query";
import { fetchCmsConfig } from "./cmsApi";
import type { CmsConfig } from "../types/cms.types";

export function useCmsConfig() {
  return useQuery<CmsConfig, Error>({
    queryKey: ['cmsConfig'],
    queryFn: fetchCmsConfig
  })
}