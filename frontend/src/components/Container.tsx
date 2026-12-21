import type { HTMLAttributes } from 'react'

type ContainerWidth = 'content' | 'wide'

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  width?: ContainerWidth
}

function Container({ className = '', width = 'content', ...props }: ContainerProps) {
  const maxWidth = width === 'wide' ? 'max-w-wide' : 'max-w-content'

  return <div className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${maxWidth} ${className}`} {...props} />
}

export default Container
