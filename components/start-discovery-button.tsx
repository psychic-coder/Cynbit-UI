'use client'

import type { ComponentProps } from 'react'
import { Button } from '@/components/ui/button'

type StartDiscoveryButtonProps = Omit<ComponentProps<typeof Button>, 'onClick'>

export function StartDiscoveryButton({ children, ...props }: StartDiscoveryButtonProps) {
  function scrollToBuilder() {
    document.getElementById('scope')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <Button type="button" onClick={scrollToBuilder} aria-label="Start discovery and open the AI scope builder" {...props}>
      {children}
    </Button>
  )
}
