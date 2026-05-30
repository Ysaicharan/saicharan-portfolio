import { motion } from "framer-motion";
import { personalInfo } from "../data/personal";

function About() {
  return (
    <section
      id="about"
      className="py-24 px-6"
    >
      <div className="max-w-5xl mx-auto">

        <motion.h2
          className="text-4xl font-bold mb-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          About Me
        </motion.h2>

        <motion.div
          className="bg-slate-900 rounded-2xl p-8 border border-slate-800"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <p className="text-slate-300 leading-loose">
            {personalInfo.about}
          </p>

          <div className="mt-8">
            <h3 className="font-semibold text-xl mb-4">
              Interests
            </h3>

            <div className="flex flex-wrap gap-3">
              {personalInfo.interests.map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 rounded-full bg-blue-500/20 text-blue-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}

export default About;