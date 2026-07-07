import Hero from "../components/hero";
import HomeAbout from "../components/HomeAbout";
import ExpandingWorks from "../components/ExpandingWorks";
import HomeServices from "../components/HomeServices";
import HomeContact from "../components/HomeContact";

const Home = () => {
  return (
    <div className="bg-ink">
      <Hero />
      <HomeAbout />
      <ExpandingWorks />
      <HomeServices />
      <HomeContact />
    </div>
  );
};

export default Home;
