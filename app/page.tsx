// app/page.tsx
import SearchBar from './components/SearchBar';
import Link from 'next/link';

export default function Page() {
  return (
    <section className="main-content neumo flex flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold">Bienvenido a Rata Audaz</h1>
      <p className="text-lg text-accent-pink">
        Este es un ejemplo debajo del Topbar.
      </p>
      <SearchBar />
      <Link href="/login" className="text-accent-green underline">
        Ir al Login
      </Link>
    </section>
  );
}
