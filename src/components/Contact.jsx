import { personalInfo } from "../data/personal";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-16">
          Contact Me
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

            <h3 className="text-2xl font-semibold mb-6">
              Let's Connect
            </h3>

            <div className="space-y-5">

              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4"
              >
                <FaEnvelope className="text-blue-400" />
                <span>{personalInfo.email}</span>
              </a>

              <div className="flex items-center gap-4">
                <FaPhone className="text-blue-400" />
                <span>{personalInfo.phone}</span>
              </div>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4"
              >
                <FaLinkedin className="text-blue-400" />
                LinkedIn
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4"
              >
                <FaGithub className="text-blue-400" />
                GitHub
              </a>

            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

            <h3 className="text-2xl font-semibold mb-4">
              Open For
            </h3>

            <ul className="space-y-3 text-slate-300">
              <li>• Software Engineering Roles</li>
              <li>• Java Developer Roles</li>
              <li>• Full Stack Developer Roles</li>
              <li>• Internship Opportunities</li>
              <li>• Backend Development Roles</li>
            </ul>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;