import React from "react";
import Layout from "../components/Layout/Layout";
import Main from "../components/Main/Main";
import About from "../components/About/About";
import Skills from "../components/Skills/Skills";
import ProjectPage from "../components/Projects/ProjectPage";
import Contact from "../components/Contact/Contact";
import Activities from "../components/Activities/Activities";
import Experience from "../components/Experience/Experience";
import PortfolioIntro from "../components/PortfolioIntro/PortfolioIntro";


Home.propTypes = {};

function Home(props) {
  return (
    <>
      <PortfolioIntro />

      <Layout />
      <Main />
      <About />
      <Experience />
      <Skills />
      <Activities />
      <ProjectPage />
      <Contact />
    </>
  );
}

export default Home;
