import Hero from "./composant/Hero";
import Benefits from "./composant/Benefits";
import About from "./composant/About";
import Shop from "./composant/Shop";
import Testimonials from "./composant/Testimonials";
import Contact from "./composant/Contact";
import AuthForm from "./composant/AuthForm";

export default function Home() {
  return (
    <main>
      <Hero />
      <Shop />
      <Testimonials />
      <Contact />
      <AuthForm />
      <About />
      <Benefits />
    </main>
  );
}