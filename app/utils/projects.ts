// ============================================================
// PROJECT UTILITIES — Single source of truth for ordering, slugs & repos
// Used in: LandingProjects, /projects, /projects/[slug], ProjectCard
// ============================================================

export interface SortableProject {
  order?: number
  date: string
}

export interface ProjectIdentity {
  id?: string
  stem?: string
  slug?: string
}

export interface ProjectLinkSource {
  url?: string
  demoUrl?: string
  github?: string
  repos?: Array<{ label: string, url: string }>
}

export function sortProjects<T extends SortableProject>(projects: T[] | null | undefined): T[] {
  if (!projects?.length) return []

  return [...projects].sort((a, b) => {
    const orderA = a.order ?? 999
    const orderB = b.order ?? 999
    if (orderA !== orderB) return orderA - orderB

    return String(b.date).localeCompare(String(a.date))
  })
}

export function getProjectSlug(project: ProjectIdentity): string {
  if (project.slug) return project.slug
  const source = project.stem || project.id || ''
  return source
    .replace(/^(en|id)\/projects\//, '')
    .replace(/^projects\//, '')
    .replace(/\.(yml|yaml)$/, '')
    .split('/')
    .pop() || ''
}

export function getBlogSlug(post: { path?: string, stem?: string, id?: string }): string {
  const source = post.stem || post.path || post.id || ''
  return source
    .replace(/^\/?(en|id)\/blog\//, '')
    .replace(/^\/?blog\//, '')
    .replace(/\.md$/, '')
    .split('/')
    .pop() || ''
}

export function getBlogPath(post: { path?: string, stem?: string, id?: string }): string {
  return `/blog/${getBlogSlug(post)}`
}

export function getProjectDemoUrl(project: ProjectLinkSource): string | undefined {
  if (project.demoUrl) return project.demoUrl
  if (!project.url) return undefined
  // Avoid treating a GitHub/GitLab repository URL as a live demo URL
  if (/github\.com|gitlab\.com/i.test(project.url)) return undefined
  return project.url
}

export function getProjectRepos(project: ProjectLinkSource): Array<{ label: string, url: string, icon: string }> {
  if (project.repos?.length) {
    return project.repos.map(repo => ({
      label: repo.label,
      url: repo.url,
      icon: getRepoMeta(repo.url).icon
    }))
  }

  if (project.github) {
    const meta = getRepoMeta(project.github)
    return [{
      label: meta.label,
      url: project.github,
      icon: meta.icon
    }]
  }

  return []
}
