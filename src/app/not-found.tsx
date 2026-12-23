import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-space top-light">
      <div className="shell text-center">
      <h1 className="text-4xl md:text-6xl">Page not found.</h1>
      <p className="mt-5 text-lg text-secondary">This address doesn’t match any page here.</p>
      <Link href="/" className="mt-6 inline-block py-3 text-link hover:underline">
        Go to the home page <span aria-hidden="true">›</span>
      </Link>
      </div>
    </main>
  );
}
