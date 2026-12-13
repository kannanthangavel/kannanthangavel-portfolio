import { useState } from 'react'
import { SITE_META } from '../data/navigation'

/**
 * Checks whether the supplied Resume PDF exists before triggering a download.
 * Never simulates a fake download if the real PDF has not yet been provided.
 */
export function useResumeDownload() {
  const [modalOpen, setModalOpen] = useState(false)
  const [checking, setChecking] = useState(false)

  const handleDownloadResume = async () => {
    setChecking(true)
    try {
      const response = await fetch(SITE_META.resumePdfPath, { method: 'HEAD' })
      const contentType = response.headers.get('content-type') || ''
      if (response.ok && contentType.includes('application/pdf')) {
        const link = document.createElement('a')
        link.href = SITE_META.resumePdfPath
        link.download = 'Kannan-Thangavel-Resume.pdf'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        setChecking(false)
        return
      }
    } catch {
      // PDF not present yet
    }
    setChecking(false)
    setModalOpen(true)
  }

  return {
    checking,
    modalOpen,
    closeModal: () => setModalOpen(false),
    handleDownloadResume,
  }
}
