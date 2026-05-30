import { education } from "../data/education";
import { motion } from "framer-motion";

function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-16">
          Education
        </h2>

        <div className="relative border-l-2 border-blue-500">

          {education.map((item, index) => (
            <motion.div
              key={index}
              className="ml-8 mb-12"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <div className="absolute w-4 h-4 bg-blue-500 rounded-full -left-[9px]" />

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

                <h3 className="text-xl font-semibold">
                  {item.institution}
                </h3>

                <p className="text-purple-400 mt-1">
                  {item.degree}
                </p>

                <p className="text-slate-400 mt-2">
                  {item.specialization}
                </p>

                <p className="text-slate-400">
                  {item.duration}
                </p>

                <p className="text-blue-400 mt-2">
                  {item.score}
                </p>

                <p className="text-slate-500">
                  {item.location}
                </p>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Education;