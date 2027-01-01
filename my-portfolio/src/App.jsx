import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/skills";
import Experience from "./components/Experience";
import Projects from "./components/projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "PHP",
  "Laravel",
  "MySQL",
  "MongoDB",
  "WordPress",
  "Elementor",
];

const projects = [
  {
    name: "Bikeleague",
    category: "WordPress Website Editing",
    description:
      "Built and updated individual bike model pages with the latest features, specifications, images and colour options, keeping each page complete and up to date.",
    technologies: ["WordPress", "Content Management"],
    link: "https://WWW.bikeleague.in/",
  },
  {
    name: "WELVET SKIE",
    category: "WordPress & Elementor",
    description:
      "Designed and developed the complete About Us page independently using Elementor. Arranged the layout, added images and content, and made the page fully responsive across mobile, tablet and desktop.",
    technologies: ["WordPress", "Elementor"],
    link: "https://welvetskie.com/about-us/",
  },
  {
    name: "Hospital mamagement system",
    category: "MERN Stack Development",
    description:
      "Developed a full-stack Hospital Management System as a personal learning project using the MERN stack. The application is designed to manage hospital operations, including patient records, doctor information, and appointment management. Implemented REST APIs and JWT-based authentication to support secure access and efficient data management.",
    technologies: ["React.js, JavaScript, Node.js, Express.js, MongoDB, Mongoose, REST API, JWT, HTML, CSS, Postman"],
     link: "https://hospital-management-system-psi-wheat.vercel.app",
  },
  {
    name: "HTML Website Design",
    category: "Training Project",
    description:
      "Designed a web page using HTML as a task during my training and deployed it on Vercel, focusing on a clean layout and structured content.",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    link: "https://routex-sage.vercel.app",
  },
   
];

const education = [
  {
    title: "Bachelor of Commerce",
    description:
      "Completed my Bachelor's degree in Commerce from Bharathiar University. Developed a strong foundation in business, analytical thinking, and problem-solving skills.",
  },
  {
    title: "Full Stack Development",
    description:
      "Completed training in frontend and backend web development, covering HTML, CSS, JavaScript, React, Node.js, Express.js, MongoDB, PHP, Laravel and MySQL, with a focus on building responsive web applications.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");

      sections.forEach((section) => {
        const top = section.offsetTop - 150;
        const bottom = top + section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(
      `Portfolio Contact from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:mufeedariyasedk@gmail.com?subject=${subject}&body=${body}`;
       
  };

  const navigation = [
    "home",
    "about",
    "skills",
    "experience",
    "projects",
    "education",
    "contact",
  ];

  return (
    <div className="portfolio">

      <Navbar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        activeSection={activeSection}
        closeMenu={closeMenu}
        navigation={navigation}
      />

      <main>
        <Hero />

        <About />

        <Skills skills={skills} />

        <Experience />

        <Projects projects={projects} />

        <Education education={education} />

        <Contact handleContactSubmit={handleContactSubmit} />
      </main>

      <Footer />

    </div>
  );
}

export default App;