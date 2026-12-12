import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Recipe not found</h1>
      <p>We couldn&apos;t find that recipe. Try browsing all recipes instead.</p>
      <Link href="/">Back to NextBites</Link>
    </main>
  );
}
