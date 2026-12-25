import { PROFILE } from "../data";

export default function Footer() {
  return (
    <div className="w">
      <footer>
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <a className="footer-top" href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}
