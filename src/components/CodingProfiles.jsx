import { personalInfo } from "../data/personal";

function CodingProfiles() {
  return (
    <section id="profiles" className="py-24 px-6">

      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-16">
          Coding Profiles
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <a
            href={personalInfo.leetcode}
            target="_blank"
            className="bg-slate-900 border border-slate-800 rounded-xl p-6"
          >
            LeetCode
          </a>

          <a
            href={personalInfo.codechef}
            target="_blank"
            className="bg-slate-900 border border-slate-800 rounded-xl p-6"
          >
            CodeChef
          </a>

          <a
            href={personalInfo.github}
            target="_blank"
            className="bg-slate-900 border border-slate-800 rounded-xl p-6"
          >
            GitHub
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            className="bg-slate-900 border border-slate-800 rounded-xl p-6"
          >
            LinkedIn
          </a>

        </div>

      </div>

    </section>
  );
}

export default CodingProfiles;