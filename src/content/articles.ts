import type { Article, ArticleCategory } from "@/types/editorial";

export const ARTICLE_CATEGORIES: readonly ("All" | ArticleCategory)[] = [
  "All",
  "Software Engineering",
  "AI & Technology",
  "Community & Open Source",
  "Personal Experiences",
  "Tutorials & Learning",
];

/**
 * Writing & Insights — Published external articles.
 *
 * Add new Medium, Diff, or other external publications directly to this list
 * with `externalUrl` and `externalSource`.
 */
export const articles: readonly Article[] = [
  {
    slug: "from-cloud-to-community-delhi",
    title:
      "From Cloud to Community: Two Days of Learning, AI, and Meaningful Connections in Delhi",
    description:
      "Reflections from a two-day tech journey in New Delhi spanning Google Cloud Builder Day, the Wiki Public AI event at Khoj Studios, and developer community conversations around cloud architecture, AI, and collaboration.",
    category: "AI & Technology",
    publishedAt: "Medium",
    readingTime: "5 min read",
    coverImage: "/images/writing/ai-workflows.svg",
    coverAlt:
      "Editorial artwork for From Cloud to Community: Two Days of Learning, AI, and Meaningful Connections in Delhi",
    tags: ["Cloud", "AI", "Community", "Google Cloud", "New Delhi"],
    featured: true,
    externalUrl:
      "https://medium.com/@ebenezerrao3/from-cloud-to-community-two-days-of-learning-ai-and-meaningful-connections-in-delhi-97d2ebf0219f",
    externalSource: "Medium",
  },
  {
    slug: "early-arrivals-and-new-connections-road-to-wiki-in-gurugram",
    title: "Early Arrivals and New Connections: Road to Wiki in Gurugram",
    description:
      "From 2 to 4 October 2026, more than 60 participants, mentors, organisers, and Wikimedia community members came together at Bloom Hotel, Medicity, Gurugram, for the graduation of Road to Wiki Cohort.",
    category: "Community & Open Source",
    publishedAt: "Nov 7, 2026",
    readingTime: "4 min read",
    coverImage: "/images/writing/community-oss.svg",
    coverAlt:
      "Editorial network illustration for Early Arrivals and New Connections: Road to Wiki in Gurugram",
    tags: ["Wikimedia", "Road to Wiki", "Open Source", "Community", "Diff"],
    externalUrl:
      "https://diff.wikimedia.org/2026/11/07/early-arrivals-and-new-connections-road-to-wiki-in-gurugram/",
    externalSource: "Diff",
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
