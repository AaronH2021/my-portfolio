import React from 'react';
import './index.css';
import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from 'react-icons/fa';
import { motion } from "framer-motion";
import Hero3D from "./components/Hero3D";

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <div className="space-x-6">
        </div>
      </nav>

      <div className="mt-10">
        <Hero3D />
          </div>

      <section className="text-center mt-24">
        <h2 className="text-4xl md:text-5xl font-bold">Hello, I'm Aaron,</h2>
        <p className="mt-4 text-xl">Software Engineer & AI Graduate Student building web apps, data tools, and AI-powered systems!</p>
      </section>

      <section id="about" className="mt-24 max-w-4xl mx-auto text-left px-4">
        <h3 className="text-3xl font-semibold mb-4">About Me</h3>
        <p className="text-lg text-gray-300">
          I'm passionate about building beautiful and functional web applications.
          I'm a Software Engineer and M.S. Artificial Intelligence student at San Jose State University. My interests include full-stack development, recommendation systems, machine learning, and AI-powered applications. I enjoy building products that combine intuitive user experiences with data-driven decision making.
          </p>
      </section>

      <motion.div
      className="bg-gray-800 p-6 rounded-2xl shadow-lg"
      whileHover={{ scale: 1.03 }}
      >

      <section id="projects" className="mt-24 max-w-6xl mx-auto px-4">
        <h3 className="text-3xl font-semibold text-center mb-12">Projects</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h4 className="text-2xl font-bold mb-2">Portfolio Website</h4>
            <p className="text-gray-400 mb-4">This website was built with React, react-scripts, TailwindCSS, react-icons, HTML, CSS, and Javascript.</p>
            <a href="https://github.com/AaronH2021/my-portfolio" target="_blank" rel="noopener noreferrer">
              <button className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-all">
                GitHub
              </button>
            </a>
            </div>
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg flex gap-3">
            <h4 className="text-2xl font-bold mb-2">Financial Data Filter App</h4>
            <p className="text-gray-400 mb-4">Used React to fetch, filter, and display data from the Financial Modeling Prep API.</p>
            <a href="https://github.com/AaronH2021/financial-data-app?tab=readme-ov-file" target="_blank" rel="noopener noreferrer">
              <button className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-all">
                GitHub
              </button>
            </a>
            <a href="https://aaronh2021.github.io/financial-data-app/" target="_blank" rel="noopener noreferrer">
              <button className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-all">
                View Project
              </button>
            </a>
          </div>
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h4 className="text-2xl font-bold mb-2">Carely</h4>
            <p className="text-gray-400 mb-4">AI-powered healthcare chatbot featuring appointment scheduling, retrieval-augmented generation (RAG), JWT authentication, and conversational medical Q&A.</p>
            <p className="text-sm text-teal-400 mb-3"> React, FastAPI, OpenAI GPT-4o-mini, Pinecone, SQLite, SQLAlchemy, JWT, NLTK </p>
            <a href="https://github.com/AaronH2021/Carely" target="_blank" rel="noopener noreferrer">
              <button className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-all">
                GitHub
              </button>
            </a>
          </div>
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h4 className="text-2xl font-bold mb-2">SmartStay</h4>
            <p className="text-gray-400 mb-4">Hybrid Airbnb recommendation system combining content-based filtering, collaborative filtering, popularity scoring, and AI-generated travel insights.</p>
            <p className="text-sm text-teal-400 mb-3">Streamlit, Python, scikit-learn, Plotly, Google Gemini </p>
            <a href="https://github.com/louis-liu-z/SmartStay" target="_blank" rel="noopener noreferrer">
              <button className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-all">
                GitHub
              </button>
            </a>
          </div>
        </div>
      </section>

      </motion.div>

      <motion.section
        id="skills"
        className="mt-24 max-w-4xl mx-auto text-center px-4"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h3 className="text-3xl font-semibold mb-6">Skills</h3>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
    <div className="bg-gray-800 rounded-xl p-5">
      <h4 className="text-xl font-semibold text-white mb-3">Languages</h4>
      <p className="text-gray-300">Python, Java, JavaScript, C++, SQL, HTML, CSS, LaTeX</p>
    </div>

    <div className="bg-gray-800 rounded-xl p-5">
      <h4 className="text-xl font-semibold text-white mb-3">Frontend</h4>
      <p className="text-gray-300">React.js, TailwindCSS, Three.js, jQuery</p>
    </div>

    <div className="bg-gray-800 rounded-xl p-5">
      <h4 className="text-xl font-semibold text-white mb-3">Backend & Databases</h4>
      <p className="text-gray-300">Django, MySQL, MongoDB, Firebase, Axios</p>
    </div>

    <div className="bg-gray-800 rounded-xl p-5">
      <h4 className="text-xl font-semibold text-white mb-3">AI/ML & Data</h4>
      <p className="text-gray-300">TensorFlow, NumPy, OpenCV</p>
    </div>

    <div className="bg-gray-800 rounded-xl p-5 md:col-span-2">
      <h4 className="text-xl font-semibold text-white mb-3">Tools & Platforms</h4>
      <p className="text-gray-300">GitHub, Google Cloud, AWS, Linux/Unix, Slack, Jira, PuTTY</p>
    </div>
  </div>
</section>

</motion.section>

      <section id="contact" className="mt-24 max-w-4xl mx-auto text-center px-4 pb-20">
        <h3 className="text-3xl font-semibold mb-6">Contact</h3>
        <div className="flex flex-wrap justify-center gap-4">
  <a
    href="https://drive.google.com/file/d/100cgBdEWHU7ulmDvZCDJOgGmbCERsY2B/view?usp=sharing"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-all inline-flex items-center gap-2"
    >
    <FaFileAlt size={20} />
    Resume
    </a>
  <a
    href="https://github.com/AaronH2021"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-all inline-flex items-center gap-2"
  >
    <FaGithub size={20} />
    GitHub
  </a>
  <a
    href="https://www.linkedin.com/in/aaron-hung/"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-all inline-flex items-center gap-2"
  >
    <FaLinkedin size={20} />
    LinkedIn
  </a>
  <a
    href="mailto:aaronhung50@gmail.com"
    className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-all inline-flex items-center gap-2"
  >
    <FaEnvelope size={20} />
    Email Me
  </a>
</div>
      </section>
    </div>
  );
}

export default App;
