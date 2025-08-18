import '../styles/globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useRouter } from 'next/router'

function MyApp({ Component, pageProps }) {
  const router = useRouter()
  const hideFooterOn = ['/contact'] // масив сторінок, де не показувати Footer

  const shouldHideFooter = hideFooterOn.includes(router.pathname)

  return (
    <>
      <Navbar />
      <Component {...pageProps} />
      {!shouldHideFooter && <Footer />}
    </>
  )
}

export default MyApp
