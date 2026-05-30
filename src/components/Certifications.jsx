import { certifications } from "../data/certifications";
import { FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";

function Certifications() {
  return (
    <section
      id="certifications"
      className="py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-16">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {certifications.map((cert, index) => (
            <motion.a
              key={index}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="block bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition-all duration-300 shadow-lg"
            >
              <div className="flex justify-between items-start">

                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {cert.title}
                  </h3>

                  <p className="text-slate-400 mt-2">
                    {cert.issuer}
                  </p>
                </div>

                <FaExternalLinkAlt
                  className="text-blue-400"
                  size={18}
                />

              </div>

              <div className="mt-6">
                <span className="text-blue-400 font-medium">
                  View Certificate →
                </span>
              </div>

            </motion.a>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;