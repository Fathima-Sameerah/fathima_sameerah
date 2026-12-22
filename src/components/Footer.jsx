import { PROFILE } from "../data";

export default function Footer() {
  return (
    <div className="w">
      <footer>
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <span>Built with React and Framer Motion</span>
      </footer>
    </div>
  );
}
