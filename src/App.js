import React from "react";
import "./index.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import Hero3D from "./components/Hero3D";
import SectionVisual from "./components/SectionVisual";

const projects = [
  {
    title: "Carely",
    type: "AI Healthcare Chatbot",
    tech: "React • FastAPI • OpenAI • Pinecone • SQLite",
    description:
      "AI-powered healthcare chatbot with appointment scheduling, Q&A support, RAG-enhanced responses, JWT authentication, and a modern React frontend.",
    github: "https://github.com/AaronH2021/Carely",
  },
  {
    title: "SmartStay",
    type: "Recommendation System",
    tech: "Streamlit • scikit-learn • Plotly • Gemini",
    description:
      "Hybrid Airbnb recommendation system combining content-based filtering, collaborative filtering, popularity scoring, recency signals, and AI-generated explanations.",
    github: "https://github.com/louis-liu-z/SmartStay",
  },
  {
    title: "Financial Data Filter App",
    type: "Data Dashboard",
    tech: "React • Axios • TailwindCSS • API Integration",
    description:
      "React app that fetches, filters, and displays company financial data from the Financial Modeling Prep API with a clean interactive interface.",
    github: "https://github.com/AaronH2021/financial-data-app?tab=readme-ov-file",
    demo: "https://aaronh2021.github.io/financial-data-app/",
  },
  {
    title: "Portfolio Website",
    type: "Personal Website",
    tech: "React • TailwindCSS • Framer Motion • React Three Fiber",
    description:
      "Personal portfolio website built to showcase software engineering projects, AI work, skills, experience, and contact links.",
    github: "https://github.com/AaronH2021/my-portfolio",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      <nav className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Aaron Hung</h1>

          <div className="hidden md:flex gap-6 text-gray-300">
            <a href="#about" className="hover:text-teal-400">
              About
            </a>
            <a href="#projects" className="hover:text-teal-400">
              Work
            </a>
            <a href="#skills" className="hover:text-teal-400">
              Skills
            </a>
            <a href="#contact" className="hover:text-teal-400">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6">
        <section className="min-h-[85vh] grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-teal-400 mb-4 text-lg">Hi, I'm Aaron Hung</p>

            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
              Software Engineer & AI Graduate Student
            </h2>

            <p className="mt-6 text-xl text-gray-300 leading-relaxed">
              I build web applications, data tools, recommendation systems, and
              AI-powered products.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-3 px-6 rounded-full transition"
              >
                View Work
              </a>

              <a
                href="https://drive.google.com/file/d/100cgBdEWHU7ulmDvZCDJOgGmbCERsY2B/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 hover:border-teal-400 text-white font-semibold py-3 px-6 rounded-full transition inline-flex items-center gap-2"
              >
                <FaFileAlt />
                Resume
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="bg-gray-900/60 border border-white/10 rounded-3xl p-3 shadow-2xl"
          >
            <Hero3D />
          </motion.div>
        </section>

        <motion.section
          id="about"
          className="mt-24 grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div>
            <h3 className="text-3xl font-semibold">Bio</h3>
          </div>

          <div className="md:col-span-2 text-gray-300 text-lg leading-relaxed">
            <p>
              I'm a Software Engineer and M.S. Artificial Intelligence student
              at San Jose State University. My interests include full-stack
              development, machine learning, recommendation systems, and
              AI-powered applications.
            </p>

            <p className="mt-4">
              I enjoy building products that combine clean user experiences with
              practical technical systems, from React interfaces to backend APIs,
              RAG pipelines, and data-driven recommendation tools.
            </p>
          </div>
        </motion.section>

        <motion.section
          id="skills"
          className="mt-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-3 gap-8 items-center mb-10">
            <div className="md:col-span-2">
              <h3 className="text-3xl font-semibold">Skills</h3>
              <p className="text-gray-300 mt-3">
                Technologies I use to build full-stack, AI, and data-focused
                applications.
              </p>
            </div>

            <SectionVisual type="lightbulb" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              [
                "Languages",
                "Python, Java, JavaScript, C++, SQL, HTML, CSS, LaTeX",
              ],
              ["Frontend", "React.js, TailwindCSS, Three.js, jQuery"],
              [
                "Backend & Databases",
                "Django, MySQL, MongoDB, Firebase, Axios",
              ],
              ["AI/ML & Data", "TensorFlow, NumPy, OpenCV, scikit-learn"],
              [
                "Tools & Platforms",
                "GitHub, Google Cloud, AWS, Linux/Unix, Slack, Jira, PuTTY",
              ],
              [
                "Focus Areas",
                "Web Apps, AI Systems, Recommenders, Data Tools",
              ],
            ].map(([title, content]) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.45 }}
                viewport={{ once: true }}
                className="bg-gray-900 border border-white/10 rounded-2xl p-6"
              >
                <h4 className="text-xl font-semibold text-white mb-3">
                  {title}
                </h4>
                <p className="text-gray-300">{content}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <section id="projects" className="mt-24">
          <div className="grid md:grid-cols-3 gap-8 items-center mb-10">
            <motion.div
              className="md:col-span-2"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <p className="text-teal-400 mb-2">My Current Work</p>
              <h3 className="text-3xl font-semibold">Featured Projects</h3>
              <p className="text-gray-300 mt-3">
                A collection of AI, recommendation, data, and full-stack web
                applications.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <SectionVisual type="laptop" />
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.45 }}
                viewport={{ once: true }}
                className="bg-gray-900 border border-white/10 rounded-3xl p-7 shadow-lg"
              >
                <p className="text-teal-400 text-sm mb-2">{project.type}</p>
                <h4 className="text-2xl font-bold mb-3">{project.title}</h4>
                <p className="text-sm text-gray-400 mb-4">{project.tech}</p>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-5 rounded-full transition inline-flex items-center gap-2"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-white/20 hover:border-teal-400 text-white font-semibold py-2 px-5 rounded-full transition"
                    >
                      View Project
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <motion.section
          className="mt-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-semibold mb-8">Journey</h3>

          <div className="space-y-6 border-l border-white/10 pl-6">
            {[
              ["2021 - 2023", "Full Stack Developer @ My Influency"],
              ["2023", "B.S. Computer Science @ UC Riverside"],
              ["2024", "Software Engineer @ Arctex"],
              [
                "2024 - Present",
                "M.S. Artificial Intelligence @ San Jose State University",
              ],
              [
                "2024 - 2025",
                "Data Operations Specialist @ Apple",
              ],
              [
                "2025 - Present",
                "Building AI, recommender, and full-stack projects",
              ],
            ].map(([year, text]) => (
              <div key={year}>
                <p className="text-teal-400 font-semibold">{year}</p>
                <p className="text-gray-300 text-lg">{text}</p>
              </div>
            ))}
          </div>
        </motion.section>

        <section id="contact" className="mt-24 pb-20">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <p className="text-teal-400 mb-2">Get in touch</p>
              <h3 className="text-4xl font-semibold mb-6">Let's connect</h3>

              <div className="flex flex-wrap gap-4">
                <a
                  href="https://github.com/AaronH2021"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-900 border border-white/10 hover:border-teal-400 py-3 px-6 rounded-full inline-flex items-center gap-2"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/aaron-hung/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-900 border border-white/10 hover:border-teal-400 py-3 px-6 rounded-full inline-flex items-center gap-2"
                >
                  <FaLinkedin />
                  LinkedIn
                </a>

                <a
                  href="mailto:aaronhung50@gmail.com"
                  className="bg-gray-900 border border-white/10 hover:border-teal-400 py-3 px-6 rounded-full inline-flex items-center gap-2"
                >
                  <FaEnvelope />
                  Email
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <SectionVisual type="phone" />
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
