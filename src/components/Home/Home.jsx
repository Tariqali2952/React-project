import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import About from "../About/About";
import Projects from "../Projects/Projects";
import Services from "../Services/Services";
import Contact from "../Contact/Contact";
import Blog from "../Blog/Blog";
import SingleBlog from "../SingleBlog/SingleBlog";
import Element from "../Element/Element";
import ProjectDetail from "../ProjectDetail/ProjectDetail";
import ServicesDetail from "../ServiceDetails/ServicesDetail";
import Hero from "../Hero/Hero";
import ServicesSection from "../Services/Services";
import Talk from "../Talk/Talk";
import Team from "../Team/Team";
import LatestNews from "../LatestNews/LatestNews";

const Home = () => {
  return (
    <div>
      <Navbar />

      {/* Routes define karo content ke liye */}
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <ServicesSection />
            <About />
            <Projects />
            <Talk />
            <Team />
            <LatestNews />
          </>
        } />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog-details" element={<SingleBlog />} />
        <Route path="/element" element={<Element />} />
        <Route path="/project-details" element={<ProjectDetail />} />
        <Route path="/services-details" element={<ServicesDetail />} />
      </Routes>

      <Footer />
    </div>
  );
};

export default Home;