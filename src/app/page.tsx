import About from "../components/About/About";
import Blogs from "../components/Blogs/Blogs";
import FeaturedProject from "../components/FeaturedProject/FeaturedProject";
import Navbar from "../components/Navbar/Navbar";
import Services from "../components/Services/Services";
import Testimonials from "../components/Testimonials/Testimonials";
import HeroCircle from "../components/Hero/HeroCircle";
import Hero from "../components/Hero/Hero";
import Footer from "../components/Footer/Footer";
import Contact from "../components/Contact/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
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
      <Footer />
    </main>
  );
}
