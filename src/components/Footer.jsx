function Footer() {
  return (
    <footer className="border-t border-slate-800 py-8 text-center">

      <p className="text-slate-400">
        © {new Date().getFullYear()} Yedlaprolu Sai Charan
      </p>

      <p className="text-slate-500 mt-2">
        Built with React, Tailwind CSS & Framer Motion
      </p>

    </footer>
  );
}

export default Footer;