import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link href="/" aria-label="NextBites home">
        🍽 NextBites
      </Link>
    </nav>
  );
}
