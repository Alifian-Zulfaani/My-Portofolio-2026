// ============================================================
// CLIPBOARD UTILITY — Copy text + toast notification
// Auto-imported, bisa langsung panggil copyToClipboard() di mana saja
// ============================================================

export function copyToClipboard(toCopy: string, message: string = 'Copied to clipboard') {
  const toast = useToast()

  if (!navigator.clipboard?.writeText) {
    toast.add({ title: 'Clipboard is not supported in this browser', color: 'error', icon: 'i-lucide-alert-circle' })
    return
  }

  navigator.clipboard.writeText(toCopy)
    .then(() => {
      toast.add({ title: message, color: 'success', icon: 'i-lucide-check-circle' })
    })
    .catch(() => {
      toast.add({ title: 'Failed to copy to clipboard', color: 'error', icon: 'i-lucide-alert-circle' })
    })
}
