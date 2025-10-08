import Image from "next/image";
import Hero from "./components/HeroSection";
import Projects from "./components/project";
import Blogs from "./components/Blog";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import ContactCards from "./components/achiement";
import ExperienceCards from "./components/experience";
import SkillsTabs from "./components/textstack";

export default function Home() {
  return (
   <div>
    <Hero/>
    <ContactCards/>
    <ExperienceCards/>
    <SkillsTabs/>
    <Projects/>
    
    
    <Contact/>
    <Footer/>
   </div>
   
  );
}
