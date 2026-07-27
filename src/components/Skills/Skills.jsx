// src/components/Skills/Skills.jsx
import React from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";

const Skills = () => (
  <section
    id="skills"
    className="py-24 pb-24 px-[6vw] md:px-[7vw] lg:px-[20vw] font-sans bg-skills-gradient clip-path-custom relative overflow-hidden"
  >
    {/* Section Title */}
    <div className="text-center mb-8 relative z-10">
      <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wider">SKILLS</h2>
      <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-2"></div>
      <p className="text-gray-400 mt-4 text-base sm:text-lg font-semibold">
        A collection of my technical skills and expertise honed through various projects and experiences
      </p>
    </div>

    {/* Skill Categories */}
    <div className="flex flex-wrap gap-5 py-10 justify-center relative z-10">
      {SkillsInfo.map((category) => (
        <Tilt
          key={category.title}
          className="w-full sm:w-[48%] mb-6"
          tiltMaxAngleX={10}
          tiltMaxAngleY={10}
          perspective={1000}
          scale={1.02}
          transitionSpeed={800}
          gyroscope={true}
        >
          <div className="bg-gray-900/40 backdrop-blur-md px-6 sm:px-8 py-8 h-full rounded-2xl border border-white/10 shadow-[0_0_20px_1px_rgba(130,69,236,0.15)] hover:shadow-[0_0_30px_rgba(130,69,236,0.35)] hover:border-[#8245ec]/40 transition-all duration-300">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 text-center tracking-wide">
              {category.title}
            </h3>

            {/* Skill Items */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center justify-center space-x-2 bg-[#050414]/50 border border-white/10 rounded-2xl py-2 px-2 hover:border-[#8245ec]/50 hover:bg-purple-950/20 transition-all duration-300 cursor-pointer group"
                >
                  <img
                    src={skill.logo}
                    alt={`${skill.name} logo`}
                    className="w-5 h-5 sm:w-6 sm:h-6 object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                  <span className="text-xs sm:text-sm text-gray-300 font-medium group-hover:text-white transition-colors">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Tilt>
      ))}
    </div>
  </section>
);

export default Skills;
