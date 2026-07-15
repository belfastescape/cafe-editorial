import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import HoursContact from "@/components/HoursContact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="max-w-full overflow-x-hidden">
      <Nav />
      <Hero />
      <Welcome />
      <Menu />
      <Gallery />
      <HoursContact />
      <Footer />
    </div>
  );
}
