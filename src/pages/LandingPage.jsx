import Hero from "../components/Hero";
import BetterFood from "../components/BetterFood";
import Waiting from "../components/WaitingForYou";
import VegGoAppsSection from "../components/VegGoAppsSection";
import DownloadApp from "../components/DownloadApp ";
import Footer from "../components/Footer";

const LandingPage = () => {
  return (
    <main>
      {/* =========================
          MOBILE
          ========================= */}
      <div className="block md:hidden">
        <Hero />
        <BetterFood />
        <Waiting />
        <VegGoAppsSection />
        <DownloadApp />
        <Footer />
      </div>

      {/* =========================
          DESKTOP / TABLET
          ========================= */}
      <div className="hidden md:block">
        <Hero />
        <BetterFood />
        <Waiting />
        <VegGoAppsSection />
        <DownloadApp />
        <Footer />
      </div>
    </main>
  );
};

export default LandingPage;