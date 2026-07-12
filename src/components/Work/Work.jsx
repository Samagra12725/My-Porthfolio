import React, { useState, useRef, useEffect } from "react";
import { projects } from "../../constants";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const modalRef = useRef(null);

  // Close modal on Esc key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [selectedProject]);

  // Close modal on outside click
  const handleBackdropClick = (e) => {
    if (modalRef.current && e.target === modalRef.current) {
      setSelectedProject(null);
    }
  };

  return (
    <section
      id="work"
      className="py-24 px-[5vw] md:px-[7vw] lg:px-[15vw] font-sans relative min-h-screen bg-[#0d081f]"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">PROJECTS</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="border border-white/10 bg-gray-900/80 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden cursor-pointer hover:shadow-purple-500/40 hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="p-4">
              <img
                src={project.image}
                alt={project.title + ' screenshot'}
                className="w-full h-48 object-cover rounded-xl"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                {project.title}
              </h3>
              <p className="text-gray-400 mb-4 pt-2 line-clamp-3 min-h-[60px]">
                {project.description}
              </p>
              <div className="mb-2 flex flex-wrap gap-2">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-[#251f38] text-xs font-semibold text-purple-400 rounded-full px-2 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          ref={modalRef}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 p-2"
          onClick={handleBackdropClick}
        >
          <div className="bg-gray-900 rounded-xl shadow-2xl w-full max-w-2xl overflow-y-auto max-h-[90vh] relative animate-fadeIn">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-white text-3xl font-bold hover:text-purple-500 focus:outline-none"
              aria-label="Close modal"
            >
              &times;
            </button>
            <div className="flex flex-col items-center p-6">
              <img
                src={selectedProject.image}
                alt={selectedProject.title + ' large preview'}
                className="w-full max-h-64 object-contain rounded-xl shadow-lg mb-6"
              />
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 text-center">
                {selectedProject.title}
              </h3>
              <p className="text-gray-300 mb-4 text-center">
                {selectedProject.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6 justify-center">
                {selectedProject.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-[#251f38] text-xs font-semibold text-purple-400 rounded-full px-2 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 w-full">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-gray-800 hover:bg-purple-800 text-gray-300 px-4 py-2 rounded-xl text-center font-semibold transition"
                >
                  View Code
                </a>
                <a
                  href={selectedProject.webapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-purple-600 hover:bg-purple-800 text-white px-4 py-2 rounded-xl text-center font-semibold transition"
                >
                  View Live
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;