import { notFound } from 'next/navigation'

interface PageProps {
  params: {
    slug: string
  }
}

export default async function Page({ params }: PageProps) {
  // CMS functionality removed - redirect to 404
  notFound()
}

