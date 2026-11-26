import { siteConfig, socialProfiles } from "@/config/site";

/** Dados estruturados (schema.org) do site e do autor. */
export function siteStructuredData() {
  const personId = `${siteConfig.url}/#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.author.name,
        jobTitle: siteConfig.author.jobTitle,
        url: siteConfig.url,
        ...(socialProfiles.length > 0 && { sameAs: socialProfiles }),
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        inLanguage: siteConfig.language,
        author: { "@id": personId },
      },
    ],
  };
}
