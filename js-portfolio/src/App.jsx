
import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Section from "./components/Section";


export default function App() {
  return (
    <div className="app-root">
      <Navbar />
      <main>
        <Hero />
        <Section id="about" title="About" subtitle="Who I am">
          <p>
    I’m a <strong>Full Stack Developer</strong> with a B.Tech in <strong>Electronics Engineering</strong>, passionate about crafting dynamic and high-performance web experiences. I work with <strong>Next.js</strong>, <strong>React.js</strong>, and <strong>FastAPI</strong> to build responsive applications that blend functionality with design.
  </p>
  <p>
    I love creating interactive user interfaces using tools like <strong>Framer Motion</strong> and <strong>Three.js</strong>, bringing motion and 3D to the web. With a strong foundation in <strong>JavaScript (ES6+)</strong>, <strong>HTML5</strong>, and <strong>CSS3</strong>, I focus on writing clean, reusable code and optimizing performance across devices.
  </p>
  <p>
    I’m experienced in <strong>RESTful API integration</strong>, <strong>version control with Git</strong>, and <strong>Agile collaboration</strong>, always aiming to deliver seamless and engaging digital experiences that connect technology with creativity.
  </p>
        </Section>

        <Section id="courses" title="Courses" subtitle="Certifications & Learning">
  <ul>
    <li>HTML and CSS in Depth – Meta</li>
    <li>Advanced React – Meta</li>
    <li>Git and GitHub – Google</li>
    <li>Generative AI: Prompt Engineering Basics – IBM</li>
    <li>Cloud Computing on Google Cloud – Innovate</li>
    <li>Python – Main Flow Services</li>
    <li>English Communication for Tech Professionals – Arizona State University</li>
    <li>DevOps and Jenkins Fundamentals – LearnkartS</li>
    <li>Continuous Monitoring with Jenkins – LearnkartS</li>
    <li>Continuous Integration & Continuous Deployment – LearnkartS</li>
    <li>Introduction to Data Analytics – IBM</li>
  </ul>
  
</Section>

        <Section id="contact" title="Contact" subtitle="Let’s talk">
          <p>
            Email: <a href="mailto:your.varadsoni@gmail.com">varadsoni@gmail.com</a>
          </p>
          <p>
    Phone: <a href="tel:+91 9552480148">+91 9552480148</a>
  </p>
        </Section>
      </main>

      <footer style={{ textAlign: "center", padding: 24, color: "#9aa4c3" }}>
        © {new Date().getFullYear()} Varad Soni — Built with React + R3F + Framer Motion
      </footer>
    </div>
  );
}
