import { achievements } from "../data/achievements";

function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-16">
          Achievements
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {achievements.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center"
            >
              <h3 className="text-4xl font-bold text-blue-400">
                {item.value}
              </h3>

              <p className="mt-4 text-slate-300">
                {item.title}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Achievements;