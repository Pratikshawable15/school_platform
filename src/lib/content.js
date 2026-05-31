import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";

export function getConfig() {
  return config;
}

export function getSiteContent() {
  return siteContent;
}

export async function getApiReadyContent() {
  return {
    config,
    siteContent,
  };
}
