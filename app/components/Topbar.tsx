// app/components/Topbar.tsx
import "./topbar.css";
import SearchBar from "./SearchBar";
import SocialIcons from "./SocialIcons";

export default function Topbar() {
  return (
    <nav className="topbar neumo flex items-center justify-between px-6">
      <SearchBar />
      <h1 className="text-xl font-bold text-accent-blue">Rata Audaz</h1>
      <SocialIcons />
    </nav>
  );
}
