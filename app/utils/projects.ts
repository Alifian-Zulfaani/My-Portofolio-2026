// ============================================================
// PROJECT SORT UTILITY — Single source of truth for ordering
// Priority: `order` ascending (smaller = first), then `date` descending
// Used in: LandingProjects, /projects page
// ============================================================

export interface SortableProject {
  order?: number
  date: string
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
