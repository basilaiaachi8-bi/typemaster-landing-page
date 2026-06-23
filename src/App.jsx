import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import FeaturesGrid from "./components/FeaturesGrid";
import FeaturesList from "./components/FeaturesList";
import Footer from "./components/Footer";

function App() {
  return (
    <div class="min-h-screen bg-white text-[#162542] antialiased relative overflow-x-hidden">
      {}
      <div class="hidden xl:block absolute left-0 top-[450px] w-[65px] h-[240px] bg-[#E9EEF2] rounded-r-3xl -translate-x-4"></div>

      {}
      <div class="hidden lg:block absolute right-0 top-[120px] translate-x-1/2 pointer-events-none">
        <img src="/pattern-square (1).svg" alt="pattern" class="opacity-100" />
      </div>

      <div class="relative z-10">
        <Header />
        <main>
          <Hero />
          <FeaturesGrid />
          <FeaturesList />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
