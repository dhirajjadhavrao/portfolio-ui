import { Hero, Marquee, TopBar } from "./components/Hero";
import { Contact, Experience, Footer, Numbers, Projects, Toolbox, Work, Writing } from "./components/Sections";

export default function App() {
  return (
    <div className="mx-auto max-w-[1440px] border-x-0 border-ink xl:border-x-2">
      <TopBar />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Numbers />
        <Experience />
        <Projects />
        <Toolbox />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
