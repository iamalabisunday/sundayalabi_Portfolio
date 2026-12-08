import Header from "./components/Header";
import SideNav from "./components/SideNav";
import About from "./components/About";
import FeaturedWork from "./components/FeaturedWork";
import Experience from "./components/Experience";
import Certificates from "./components/Certificates";
import WebDesign from "./components/WebDesign";
import UiShots from "./components/UiShots";
import Writing from "./components/Writing";
import Testimonials from "./components/Testimonials";
import Approach from "./components/Approach";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CaseStudyPage from "./components/CaseStudyPage";
import { useHashRoute } from "./hooks/useHashRoute";

export default function App() {
  const { caseStudy } = useHashRoute();

  return (
    <>
      <Header />
      {!caseStudy && <SideNav />}
      <main className="mx-auto w-full max-w-[67.5rem] px-4 sm:px-6">
        {caseStudy ? (
          <>
            <CaseStudyPage slug={caseStudy} />
            <Contact />
          </>
        ) : (
          <>
            {/* Who I am → what I do → proof (best work, what people say, roles, certificates) → more work → contact */}
            <About />
            <Approach />
            <FeaturedWork />
            <Testimonials />
            <Experience />
            <Certificates />
            <WebDesign />
            <UiShots />
            <Writing />
            <Contact />
          </>
        )}
        <Footer />
      </main>
    </>
  );
}
