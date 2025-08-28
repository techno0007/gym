import React from "react";
import { Helmet } from "react-helmet";
import Header from "../../components/ui/Header";
import HeroSection from "./components/HeroSection";

const HubHomepage = () => (
  <>
    <Helmet>
      <title>DDK TECH - Transform Your Fitness Business Digital Presence</title>
      <meta
        name="description"
        content="Discover how DDK TECH creates stunning, conversion-focused websites that help fitness businesses grow. Explore our portfolio of 10 specialized gym website demos."
      />
      <meta
        name="keywords"
        content="fitness website design, gym website development, fitness business digital marketing, DDK TECH"
      />
      <meta
        property="og:title"
        content="DDK TECH - Transform Your Fitness Business Digital Presence"
      />
      <meta
        property="og:description"
        content="Discover how DDK TECH creates stunning, conversion-focused websites that help fitness businesses grow. Explore our portfolio of 10 specialized gym website demos."
      />
      <meta property="og:type" content="website" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="canonical" href="/hub-homepage" />
    </Helmet>

    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
      </main>
    </div>
  </>
);

export default HubHomepage;
