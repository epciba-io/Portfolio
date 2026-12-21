import { portfolio } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-dark text-light text-center py-4">
      <p className="mb-1">© {new Date().getFullYear()} {portfolio.name}. All rights reserved.</p>
      
    </footer>
  );
}