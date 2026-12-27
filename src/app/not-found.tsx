import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section">
      <p className="kicker">The Concept District</p>
      <h1>This street isn&apos;t on the map.</h1>
      <p>
        <Link href="/">Return to the District</Link>
      </p>
    </main>
  );
}
