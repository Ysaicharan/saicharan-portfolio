import { motion } from "framer-motion";

function Experience() {
  const experiences = [
    {
      company: "Google AI-ML Virtual Internship",
      role: "AI/ML Intern",
      duration: "Apr 2025 - Jun 2025",
      description:
        "Worked on machine learning models, feature engineering, data preprocessing, and model evaluation using Python and Scikit-Learn.",
    },
  ];

  return (
    <section
      id="experience"
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-16">
          Experience
        </h2>

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <h3 className="text-2xl font-semibold">
              {exp.company}
            </h3>

            <p className="text-blue-400 mt-2">
              {exp.role}
            </p>

            <p className="text-slate-400 mt-2">
              {exp.duration}
            </p>

            <p className="mt-4 text-slate-300 leading-relaxed">
              {exp.description}
            </p>
            <a
  href="https://drive.google.com/drive/folders/1zcILBG59-lncs9cvUjEHylYAGILrECzW?usp=drive_link"
  target="_blank"
  rel="noreferrer"
  className="inline-block mt-5 text-blue-400 hover:text-blue-300"
>
  View Internship Certificate →
</a>
          </motion.div>
        ))}

      </div>
    </section>
  );
}

export default Experience;