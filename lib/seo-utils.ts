export const generatePageMeta = (title: string, description: string, path: string) => ({
  title: `${title} | EQP Global`,
  description,
  openGraph: {
    title: `${title} | EQP Global`,
    description,
    url: `https://eqpglobal.com${path}`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | EQP Global`,
    description,
  },
})

export const generateStructuredData = (type: string, data: Record<string, any>) => {
  const baseData = {
    "@context": "https://schema.org",
    "@type": type,
  }
  return { ...baseData, ...data }
}
