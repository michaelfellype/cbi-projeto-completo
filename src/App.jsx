import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Partners from "./components/Partners";
import Differentials from "./components/Differentials";
import Education from "./components/Education";
import FullTime from "./components/FullTime";
import Structure from "./components/Structure";
import News from "./components/News";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import useLenis from "./hooks/useLenis";
import useReveal from "./hooks/useReveal";

export default function App() {
  useLenis();
  useReveal();
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex="-1">
        <Hero />
        <About />
        <Partners />
        <Differentials />
        <Education />
        <FullTime />
        <Structure />
        <News />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
