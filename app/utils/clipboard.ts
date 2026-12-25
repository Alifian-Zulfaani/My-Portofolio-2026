// ============================================================
// CLIPBOARD UTILITY — Copy text + localized toast notification
// Auto-imported by Nuxt (app/utils/)
// ============================================================

export function copyToClipboard(toCopy: string, message?: string) {
  const toast = useToast()
  const { t } = useLocale()

  if (!navigator.clipboard?.writeText) {
    toast.add({ title: t.value.clipboard.unsupported, color: 'error', icon: 'i-lucide-alert-circle' })
    return
  }

  navigator.clipboard.writeText(toCopy)
    .then(() => {
      toast.add({ title: message || t.value.clipboard.defaultSuccess, color: 'success', icon: 'i-lucide-check-circle' })
    })
    .catch(() => {
      toast.add({ title: t.value.clipboard.failed, color: 'error', icon: 'i-lucide-alert-circle' })
    })
}
