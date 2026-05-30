import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { personalInfo } from "../data/personal";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-24"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-blue-400 text-lg mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            {personalInfo.name}
          </h1>

          <TypeAnimation
            sequence={[
              "Java Full Stack Developer",
              2000,
              "Backend Enthusiast",
              2000,
              "Problem Solver",
              2000,
              "Software Engineer",
              2000,
            ]}
            wrapper="h2"
            speed={50}
            repeat={Infinity}
            className="mt-5 text-2xl md:text-3xl font-semibold text-blue-400"
          />

          <p className="mt-6 text-slate-300 leading-relaxed max-w-2xl">
            {personalInfo.tagline}
          </p>

          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 bg-blue-600 rounded-xl hover:bg-blue-700 transition"
            >
              GitHub
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 bg-purple-600 rounded-xl hover:bg-purple-700 transition"
            >
              LinkedIn
            </a>

            <a
              href={personalInfo.resume}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 border border-slate-700 rounded-xl hover:border-blue-500 transition"
            >
              Download Resume
            </a>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center items-center"
        >
          <div className="relative">

            <div className="absolute inset-0 rounded-full bg-blue-500 blur-3xl opacity-20 scale-110"></div>

            <div className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden border-4 border-blue-500 shadow-2xl shadow-blue-500/30">

              <img
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                className="w-full h-full object-cover object-[50%_20%]"
              />

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;