import { skills } from "../data/skills";

function Skills() {
  const categories = [
    {
      title: "Languages",
      data: skills.languages,
    },
    {
      title: "Frontend",
      data: skills.frontend,
    },
    {
      title: "Backend",
      data: skills.backend,
    },
    {
      title: "Databases",
      data: skills.databases,
    },
    {
      title: "Tools",
      data: skills.tools,
    },
    {
      title: "Cloud",
      data: skills.cloud,
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-16">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {categories.map((category) => (
            <div
              key={category.title}
              className="bg-slate-900 border border-slate-800 p-6 rounded-2xl"
            >
              <h3 className="text-xl font-semibold mb-6 text-blue-400">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.data.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 rounded-lg bg-slate-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;