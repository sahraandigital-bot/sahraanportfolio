import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Approach } from './components/Approach';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { AmbientLight } from './components/AmbientLight';
import { Cursor } from './components/Cursor';
import { Seo } from './seo/Seo';

export default function App() {
  return (
    <>
      <Seo />
      <ScrollProgress />
      <AmbientLight />
      <Cursor />
      <Navigation />
      <main id="main">
        <Hero />
        <About />
        <Approach />
        <Skills />
        <Projects />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
