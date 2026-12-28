// Type declarations for build-time virtual module #internal/portfolio-data

declare module '#internal/portfolio-data' {
  export interface PortfolioProjectSummary {
    slug: string
    title: string
    description: string
    date: string
    order: number
    status?: string
    role?: string
    demoUrl?: string
    url?: string
    github?: string
    repos?: Array<{ label: string, url: string }>
    tags: string[]
    features: string[]
  }

  export interface PortfolioBlogSummary {
    slug: string
    title: string
    description: string
    date: string
  }

  export interface PortfolioExperienceItem {
    date: string
    position: string
    company: {
      name: string
      url: string
    }
  }

  export interface PortfolioFaqItem {
    label: string
    content: string
  }

  export interface LocalePortfolioData {
    summary: string
    skills: string[]
    experience: PortfolioExperienceItem[]
    projects: PortfolioProjectSummary[]
    blogs: PortfolioBlogSummary[]
    faq: PortfolioFaqItem[]
  }

  export const portfolioData: {
    en: LocalePortfolioData
    id: LocalePortfolioData
  }
}
