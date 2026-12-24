import "./globals.css";
import type { Metadata } from "next";
import { siteFont } from "@/src/styles/font";

/**
 * 404 for URLs that match no route (e.g. /nope and /es/nope).
 * Bypasses the [locale] layout, so the language is unknown here: show both.
 * Next.js adds <meta name="robots" content="noindex"> and a 404 status.
 */
export const metadata: Metadata = {
  title: "Page not found | Página no encontrada",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${siteFont.variable} h-full antialiased`}>
      <body className="och-site min-h-full font-sans">
        <main>
          <section lang="en" className="hero-plain">
            <div className="wrap">
              <h1>We couldn&apos;t find the page you&apos;re looking for.</h1>
              <p className="lead">
                The page may have moved or the link may be incorrect.
              </p>
              <div className="acts">
                <a href="/" className="btn btn-sun">
                  Back to home
                </a>
              </div>
            </div>
          </section>

          <section lang="es" className="sec">
            <div className="wrap">
              <h2>No pudimos encontrar la página que busca.</h2>
              <p className="lead">
                Es posible que la página se haya movido o que el enlace sea
                incorrecto.
              </p>
              <div className="acts">
                <a href="/es" className="btn btn-line">
                  Volver al inicio
                </a>
              </div>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
