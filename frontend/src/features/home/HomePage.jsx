import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { catalogApi } from '@/features/catalog/catalogApi'
import PageStatus from '@/shared/components/PageStatus'
import { useApi } from '@/shared/hooks/useApi'
import BestSellersSection from './sections/BestSellersSection'
import CardAppSection from './sections/CardAppSection'
import CategoriesSection from './sections/CategoriesSection'
import CommitmentsSection from './sections/CommitmentsSection'
import ContactSection from './sections/ContactSection'
import HeroSection from './sections/HeroSection'
import HowItWorksSection from './sections/HowItWorksSection'
import StatsSection from './sections/StatsSection'
import TestimonialsSection from './sections/TestimonialsSection'
import TrendsSection from './sections/TrendsSection'
import TrustSection from './sections/TrustSection'

export default function HomePage() {
  const { data, error } = useApi(catalogApi.home)
  const { hash, key } = useLocation()

  // L'ancre n'existe qu'une fois la page affichée ; `key` permet de recliquer sur le même lien.
  useEffect(() => {
    if (data && hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [data, hash, key])

  if (!data) return <PageStatus error={error} />

  return (
    <>
      <HeroSection />
      <TrustSection />
      <CategoriesSection categories={data.categories} />
      <TrendsSection />
      <CommitmentsSection />
      <BestSellersSection products={data.featuredProducts} />
      <HowItWorksSection />
      <CardAppSection />
      <TestimonialsSection />
      <StatsSection />
      <ContactSection />
    </>
  )
}
