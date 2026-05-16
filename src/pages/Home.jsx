import HomeHero from "../components/HomeHero";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 }
};

function Home() {
  return (
    <div className="bg-white text-gray-900 font-sans">
      <HomeHero/>
      <Pricing/>
      <Testimonials/>
    </div>
  );
}

export default Home;