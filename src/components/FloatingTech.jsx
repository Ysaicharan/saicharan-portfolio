import {
  FaJava,
  FaReact,
  FaNodeJs,
  FaPython,
} from "react-icons/fa";

function FloatingTech() {
  return (
    <>
      <FaJava className="fixed top-40 left-8 text-5xl text-orange-500 opacity-10 animate-bounce z-0" />

      <FaReact className="fixed top-64 right-8 text-5xl text-cyan-400 opacity-10 animate-pulse z-0" />

      <FaNodeJs className="fixed bottom-40 left-10 text-5xl text-green-500 opacity-10 animate-bounce z-0" />

      <FaPython className="fixed bottom-20 right-10 text-5xl text-yellow-400 opacity-10 animate-pulse z-0" />
    </>
  );
}

export default FloatingTech;