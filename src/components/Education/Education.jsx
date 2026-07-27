import React from "react";
import { education } from "../../constants"; // Import the education data

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-[6vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3 relative overflow-hidden"
    >
      {/* Section Title */}
      <div className="text-center mb-16 relative z-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wider">EDUCATION</h2>
        <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-2"></div>
        <p className="text-gray-400 mt-4 text-base sm:text-lg font-semibold">
          My education has been a journey of learning and development. Here are the details of my academic background
        </p>
      </div>

      {/* Education Timeline */}
      <div className="relative flex flex-col space-y-12 max-w-5xl mx-auto">
        {/* Vertical line */}
        <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-[#8245ec] via-pink-500 to-indigo-600 h-full rounded-full opacity-35"></div>

        {/* Education Entries */}
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`flex flex-col md:flex-row items-start md:items-center w-full relative ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Timeline Circle */}
            <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-10">
              <div className="bg-[#050414] border-4 border-[#8245ec] w-12 h-12 md:w-14 md:h-14 rounded-full flex justify-center items-center shadow-[0_0_15px_rgba(130,69,236,0.6)]">
                <img
                  src={edu.img}
                  alt={edu.school}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>

            {/* Spacer for desktop layout */}
            <div className="hidden md:block w-1/2"></div>

            {/* Content Section */}
            <div className="pl-16 md:pl-0 w-full md:w-1/2 flex justify-start md:px-8">
              <div className="w-full bg-gray-900/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-[0_0_20px_1px_rgba(130,69,236,0.15)] hover:shadow-[0_0_30px_rgba(130,69,236,0.3)] hover:border-purple-500/30 transform transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center p-1">
                    <img
                      src={edu.img}
                      alt={edu.school}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="text-left">
                    <h3 className="text-base md:text-lg font-bold text-white leading-snug">
                      {edu.degree}
                    </h3>
                    <h4 className="text-sm text-[#8245ec] font-semibold mt-0.5">
                      {edu.school}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">{edu.date}</p>
                  </div>
                </div>

                <div className="text-left">
                  <p className="mt-4 text-xs md:text-sm font-bold text-purple-300 bg-purple-950/40 border border-purple-500/20 px-3 py-1 rounded-full inline-block">
                    Grade: {edu.grade}
                  </p>
                </div>

                <p className="mt-4 text-sm md:text-base text-gray-400 leading-relaxed text-left">
                  {edu.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
