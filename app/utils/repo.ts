// ============================================================
// REPO UTILITY — Detect repository host (GitHub / GitLab)
// Auto-imported by Nuxt (app/utils/)
// ============================================================

export interface RepoMeta {
  label: string
  icon: string
}

export function getRepoMeta(url: string): RepoMeta {
  if (url.includes('gitlab.com')) {
    return {
      label: 'GitLab',
      icon: 'i-simple-icons-gitlab'
    }
  }

  return {
    label: 'Source Code',
    icon: 'i-simple-icons-github'
  }
}
