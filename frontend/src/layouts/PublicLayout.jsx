import { Outlet } from 'react-router-dom'
import FlashMessages from '@/shared/components/FlashMessages'
import Footer from './public/Footer'
import Header from './public/Header'
import MegaNav from './public/MegaNav'
import TopBar from './public/TopBar'
import WhatsappButton from './public/WhatsappButton'

export default function PublicLayout() {
  return (
    <>
      <svg className="grain" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter="url(#n)" />
      </svg>
      <TopBar />
      <Header />
      <MegaNav />
      <FlashMessages className="wrap" />
      <Outlet />
      <Footer />
      <WhatsappButton />
    </>
  )
}
