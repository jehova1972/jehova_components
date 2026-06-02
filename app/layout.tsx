// app/layout.tsx
import './globals.css';
import Topbar from './components/Topbar';
import SocialIcons from './components/SocialIcons';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <title>Rata Audaz</title>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="min-h-screen flex flex-col bg-dark text-accent-blue">
        {/* Header global */}
        <header className="p-4 neumo">
          <Topbar />
        </header>

        {/* Contenido dinámico */}
        <main className="flex-grow">{children}</main>

        {/* Footer global */}
        <footer className="flex justify-center p-4 neumo">
          <SocialIcons />
        </footer>
      </body>
    </html>
  );
}
