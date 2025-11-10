import Cards from "@/components/Cards";
import Contact from "@/components/Contact";
import DemoSection from "@/components/DemoSection";
import Herosection from "@/components/Herosection";
import Testinomials from "@/components/Testinomials";
import Image from "next/image";

export default function Home() {
  return (
    <div>
           <Herosection/>
           <Cards/>
           <DemoSection/>
           <Testinomials/>
           <Contact/>
    </div>
  );
}
