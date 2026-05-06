import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClientsMarquee from './components/ClientsMarquee';
import About from './components/About';
import StatsBar from './components/StatsBar';
import Products from './components/Products';
import Clients from './components/Clients';
import Awards from './components/Awards';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ClientsMarquee />
      <About />
      <StatsBar />
      <Products />
      <Clients />
      <Awards />
      <Certifications />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  );
}
