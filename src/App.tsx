import Navbar from "./components/NavBar";
import Hero from "./sections/Hero";
import Expertise from "./sections/Expertise";
import Work from "./sections/Work";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Expertise />
        <Work />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
