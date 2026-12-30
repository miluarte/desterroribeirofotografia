import "./App.css";
import About from "./components/About/About";
import AnnouncementBar from "./components/AnnouncementBar/AnnouncementBar";
import Carta from "./components/Carta/Carta";
import CTA from "./components/CTA/CTA";
import Cuidado from "./components/Cuidado/Cuidado";
import Footer from "./components/Footer/Footer";
import Frase from "./components/Frase/Frase";
import GaleriaHome from "./components/GaleriaHome/GaleriaHome";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import Testimonials from "./components/Testimonials/Testimonials";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";
import { HOME } from "./data/home";
import { useRevelar } from "./lib/useRevelar";

function App() {
  useRevelar();

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <Carta />
        <Services />
        <Frase />
        <Cuidado />
        <GaleriaHome />
        <Testimonials />
        <About />
        <CTA titulo={HOME.convite.titulo} texto={HOME.convite.texto} imagem={HOME.convite.imagem} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;
