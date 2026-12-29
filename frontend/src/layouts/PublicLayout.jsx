import { Outlet } from 'react-router-dom'
import FlashMessages from '@/shared/components/FlashMessages'
import BackToTopButton from './public/BackToTopButton'
import Footer from './public/Footer'
import Header from './public/Header'
import TopBar from './public/TopBar'
import WhatsappButton from './public/WhatsappButton'

export default function PublicLayout() {
  return (
    <>
      <TopBar />
      <Header />
      <FlashMessages className="wrap" />
      <main><Outlet /></main>
      <Footer />
      <BackToTopButton />
      <WhatsappButton />
    </>
  )
}
