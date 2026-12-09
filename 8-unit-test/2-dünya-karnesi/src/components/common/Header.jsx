import { TbWorld } from "react-icons/tb";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="border-b border-paper-300/70 bg-paper-100/80 backdrop-blur">
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="group flex items-center gap-2.5">
          <TbWorld className="text-3xl text-sea transition duration-700 group-hover:rotate-360" />
          <span className="font-serif text-xl font-semibold tracking-tight">
            Dünya <span className="text-stamp italic">Karnesi</span>
          </span>
        </Link>

        <nav className="flex gap-1 text-sm text-ink-700">
          <Link to="/" className="nav-link">
            Anasayfa
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
