import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Mission } from "./components/Mission";
import { Services } from "./components/Services";
import { Innovations } from "./components/Innovations";
import { WorkInAction } from "./components/WorkInAction";
import { TrustedBy } from "./components/TrustedBy";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#030816] text-slate-300 font-sans selection:bg-cyan-500/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <Services />
        <Innovations />
        <WorkInAction />
        <TrustedBy />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
