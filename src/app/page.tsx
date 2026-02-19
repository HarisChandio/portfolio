import About from "../components/About/About";
import FeaturedProject from "../components/FeaturedProject/FeaturedProject";
import Services from "../components/Services/Services";
import Testimonials from "../components/Testimonials/Testimonials";
import HeroCircle from "../components/Hero/HeroCircle";
import Hero from "../components/Hero/Hero";
import Contact from "../components/Contact/Contact";
import Blogs from "../components/Blogs/Blogs";

export default function Home() {
  return (
    <>
      <div className="relative">
        <Hero />
        <HeroCircle />
      </div>
      <About />
      <Services />
      <FeaturedProject />
      <Testimonials />
      <Blogs />
      <Contact />
    </>
  );
}
