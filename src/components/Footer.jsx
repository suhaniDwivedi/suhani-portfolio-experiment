
function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gray-950 px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center md:flex-row">

        <a href="#home" className="text-xl font-bold text-white">
          Suhani<span className="text-purple-400">.</span>
        </a>

        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Suhani Dwivedi. All rights reserved.
        </p>

        <a
          href="#home"
          className="text-sm text-purple-400 transition hover:text-purple-300"
        >
          Back to top ↑
        </a>

      </div>
    </footer>
  );
}

export default Footer;
