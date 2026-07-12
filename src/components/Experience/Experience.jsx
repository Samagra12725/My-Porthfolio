import React from "react";
import { experiences } from "../../constants"; // Import your data

const Experience = () => {
  return (
    <section
  id="experience"
  className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2"
>
  {/* Section Title */}
  <div className="text-center mb-16">
    <h2 className="text-4xl font-bold text-white">Experience</h2>
    <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
    <p className="text-gray-400 mt-4 text-lg font-semibold">
      My Experience in Techpile Summer Internship
    </p>
  </div>

  {/* Experience Timeline */}
  <div className="relative flex flex-col items-center justify-center">
    {/* Vertical line */}
    <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-white h-full"></div>

    {/* Experience Entries */}
    {experiences.map((experience, index) => (
      <div
        key={experience.id}
        className="flex flex-col items-center mb-16 w-full sm:max-w-2xl"
      >
        {/* Timeline Circle */}
        <div className="relative z-10 mb-8">
          <div className="bg-gray-400 border-4 border-[#8245ec] w-16 h-16 rounded-full flex justify-center items-center">
            <img
              src={experience.img}
              alt={experience.company}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 rounded-2xl shadow-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] transform transition-transform duration-300 hover:scale-105 text-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 bg-white rounded-md overflow-hidden">
              <img
                src={experience.img}
                alt={experience.company}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-white">{experience.role}</h3>
              <h4 className="text-sm text-gray-300">{experience.company}</h4>
              <p className="text-sm text-gray-500 mt-2">{experience.date}</p>
            </div>
          </div>
          <p className="mt-4 text-gray-400">{experience.desc}</p>
          <div className="mt-4">
            <h5 className="font-medium text-white">Skills:</h5>
            <ul className="flex flex-wrap justify-center mt-2">
              {experience.skills.map((skill, index) => (
                <li
                  key={index}
                  className="bg-[#8245ec] text-gray-300 px-4 py-1 text-sm rounded-lg mr-2 mb-2 border border-gray-400"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>
  );
};

export default Experience;
