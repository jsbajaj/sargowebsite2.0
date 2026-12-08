import HeroSlider from '../components/HeroSlider';
import { AboutIntro, Counters, QuoteBanner, Services, ShopFloor } from '../components/HomeSections';
import Parts from '../components/Parts';
import Story from '../components/Story';
import Certifications from '../components/Certifications';
import Reach from '../components/Reach';
import Awards from '../components/Awards';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <HeroSlider />
      <Services />
      <AboutIntro />
      <Parts />
      <Counters />
      <Story />
      <Certifications />
      <ShopFloor />
      <Reach />
      <Awards />
      <QuoteBanner />
      <Contact />
    </main>
  );
}
