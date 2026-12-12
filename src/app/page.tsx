import { LocalTile } from "@/components/LocalTile";
import { locales, paseo } from "@/lib/locales";

// Esta es la página a la que apunta el QR.
export default function Portal() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-5xl flex-col items-center px-5 pb-10 pt-[max(2.5rem,env(safe-area-inset-top))]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={paseo.logo} alt={paseo.name} className="intro-logo w-64 max-w-[80%] md:w-80" />

      <p className="intro-texto mb-8 mt-8 text-center text-xs font-medium uppercase tracking-[.35em] text-accent">
        Elegí tu experiencia
      </p>

      <ul className="flex w-full flex-wrap justify-center gap-4">
        {locales.map((l, i) => (
          <li
            key={l.id}
            style={{ "--i": i } as React.CSSProperties}
            className="intro-local w-[calc(50%-8px)] md:w-[calc(33.333%-11px)] lg:w-[calc(25%-12px)]"
          >
            <LocalTile local={l} />
          </li>
        ))}
      </ul>

      <p
        className="intro-texto mt-12 text-center text-xs leading-6 text-muted"
        style={{ animationDelay: `${1.3 + locales.length * 0.14 + 0.4}s` }}
      >
        Un mismo lugar. Diferentes maneras de disfrutar.
      </p>
      <footer
        className="intro-texto mt-6 text-center text-[10px] tracking-[.2em] text-muted/80"
        style={{ animationDelay: `${1.3 + locales.length * 0.14 + 0.6}s` }}
      >
        PASEO ALTOS DEL RÍO · MENÚS DIGITALES
      </footer>

      {/* Crédito de desarrollo. Para enlazarlo, envolver la imagen en un <a href="..."> */}
      <div
        className="intro-texto mt-10 flex flex-col items-center gap-2"
        style={{ animationDelay: `${1.3 + locales.length * 0.14 + 0.8}s` }}
      >
        <span className="text-xs text-muted">Desarrollado por</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <div className="flex items-center gap-3">
  <img
    src="/images/logo-neting.png"
    alt="Net-Ing"
    className="h-8 w-auto"
  />

  <img
    src="/images/flug color.png"
    alt="Flug Diseño Grafico"
    className="h-8 w-auto"
  />
</div>
      </div>
    </main>
  );
}