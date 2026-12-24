import Nav from "@/components/site/Nav";
import Ride from "@/components/site/Ride";
import Simulator from "@/components/site/Simulator";
import Engines from "@/components/site/Engines";
import Arms from "@/components/site/Arms";
import Industries from "@/components/site/Industries";
import SoftwareBuilds from "@/components/site/SoftwareBuilds";
import { About, Contact } from "@/components/site/AboutContact";

// Sections alternate dark / light; each sets its own tone tokens (see index.css).
const Index = () => (
  <>
    <a
      href="#simulator"
      className="sr-only z-[60] rounded bg-primary px-3 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      Skip the ride
    </a>
    <Nav />
    <main className="overflow-x-clip">
      <Ride />
      <Simulator />
      <Engines />
      <Arms />
      <Industries />
      <SoftwareBuilds />
      <About />
      <Contact />
    </main>
  </>
);

export default Index;
