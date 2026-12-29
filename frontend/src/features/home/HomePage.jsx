import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { catalogApi } from '@/features/catalog/catalogApi'
import PageStatus from '@/shared/components/PageStatus'
import { useApi } from '@/shared/hooks/useApi'
import AssurancesSection from './sections/AssurancesSection'
import AtelierSection from './sections/AtelierSection'
import BestSellersSection from './sections/BestSellersSection'
import CategoriesSection from './sections/CategoriesSection'
import ContactSection from './sections/ContactSection'
import HeroSection from './sections/HeroSection'
import TestimonialsSection from './sections/TestimonialsSection'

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
      <AssurancesSection />
      <CategoriesSection categories={data.categories} />
      <BestSellersSection products={data.featuredProducts} />
      <AtelierSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  )
}
