'use client'

import { useEffect } from 'react'

export function TawkProvider() {
  useEffect(() => {
    // Initialize Tawk API object
    ;(window as any).Tawk_API = (window as any).Tawk_API || {}
    ;(window as any).Tawk_LoadStart = new Date()

    // Create and append script
    const s1 = document.createElement('script')
    const s0 = document.getElementsByTagName('script')[0]

    s1.async = true
    s1.src = 'https://embed.tawk.to/6950fdb8764214197b97b5e3/1jdi5u6un'
    s1.charset = 'UTF-8'
    s1.setAttribute('crossorigin', '*')

    if (s0 && s0.parentNode) {
      s0.parentNode.insertBefore(s1, s0)
    }

    console.log('[v0] Tawk.to script loaded')
  }, [])

  return null
}
