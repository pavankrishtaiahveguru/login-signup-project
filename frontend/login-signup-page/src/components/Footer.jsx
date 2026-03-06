const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between">
        <p className="text-sm">
          © {new Date().getFullYear()} BuyNest. All rights reserved.
        </p>

        <p className="text-sm text-gray-400">Built with React & Tailwind CSS</p>
      </div>
    </footer>
  );
};

export default Footer;
