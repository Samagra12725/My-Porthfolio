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
      className="py-24 px-[6vw] md:px-[7vw] lg:px-[15vw] font-sans relative min-h-screen bg-[#0d081f] overflow-hidden"
    >
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Section Title */}
      <div className="text-center mb-16 relative z-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wider">PROJECTS</h2>
        <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-2"></div>
        <p className="text-gray-400 mt-4 text-base sm:text-lg font-semibold max-w-2xl mx-auto">
          A showcase of the projects I have worked on, highlighting my skills and experience in various technologies.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto relative z-10">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="border border-white/5 bg-gray-900/40 backdrop-blur-md rounded-2xl overflow-hidden cursor-pointer shadow-[0_4px_30px_rgba(0,0,0,0.2)] hover:shadow-[#8245ec]/25 hover:border-[#8245ec]/40 hover:-translate-y-2 transition-all duration-300 group"
          >
            <div className="p-4">
              <div className="relative overflow-hidden rounded-xl aspect-video bg-gray-950">
                <img
                  src={project.image}
                  alt={project.title + ' screenshot'}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-60"></div>
              </div>
            </div>
            <div className="px-6 pb-6 pt-2">
              <h3 className="text-xl font-bold text-white group-hover:text-[#8245ec] transition-colors duration-300 line-clamp-1">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4 mt-2 line-clamp-3 min-h-[60px] leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {project.tags.slice(0, 4).map((tag, index) => (
                  <span
                    key={index}
                    className="bg-[#8245ec]/10 border border-[#8245ec]/20 text-xs font-semibold text-purple-300 rounded-full px-2.5 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 4 && (
                  <span className="bg-gray-800 text-xs font-semibold text-gray-400 rounded-full px-2 py-0.5">
                    +{project.tags.length - 4} more
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          ref={modalRef}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={handleBackdropClick}
        >
          <div className="bg-[#0b081e]/95 border border-white/10 rounded-2xl shadow-[0_0_50px_rgba(130,69,236,0.3)] w-full max-w-2xl overflow-y-auto max-h-[90vh] relative animate-fadeIn">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 text-2xl font-bold focus:outline-none z-10"
              aria-label="Close modal"
            >
              &times;
            </button>
            <div className="flex flex-col p-6 md:p-8">
              {/* Project Image */}
              <div className="w-full bg-gray-950/50 rounded-xl overflow-hidden shadow-inner border border-white/5 mb-6 aspect-video max-h-72">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title + ' preview'}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Title */}
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                {selectedProject.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              {/* Technology tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {selectedProject.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-[#8245ec]/10 border border-[#8245ec]/20 text-xs md:text-sm font-semibold text-purple-300 rounded-full px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 w-full mt-auto">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-gray-900 hover:bg-gray-800 text-gray-300 border border-white/10 hover:border-white/20 py-3 rounded-xl text-center font-bold tracking-wide transition-all"
                >
                  View Code
                </a>
                <a
                  href={selectedProject.webapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white py-3 rounded-xl text-center font-bold tracking-wide shadow-lg shadow-purple-500/20 transition-all"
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