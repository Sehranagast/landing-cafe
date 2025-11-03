import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Menu from './components/Menu/Menu'
import Testimonials from './components/Testimonials/Testimonials'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

export default function App() {
  return (
    <>
    <Navbar />
    <main>
      <Hero />
      <Menu />
      <Testimonials />
      <Contact />
    </main>
    <Footer />
    </>
  )
}