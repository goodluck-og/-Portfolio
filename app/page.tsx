import Image from "next/image";
import Stage from "@/components/Stage";
import TiltCard from "@/components/TiltCard";
import { projects, site, stack } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <Stage />

      <section id="projects" className="mx-auto max-w-7xl px-5 py-20 sm:px-10 sm:py-28">
        <h2 className="display text-4xl sm:text-6xl">Projects</h2>
        <ul className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.slug}>
              <TiltCard>
                <div className="rounded-2xl p-5 sm:p-8" style={{ backgroundColor: p.bg }}>
                  <Image
                    src={`/projects/${p.slug}.webp`}
                    alt={`${p.title} home screen`}
                    width={1200}
                    height={900}
                    sizes="(min-width: 768px) 45vw, 90vw"
                    className="rounded-lg"
                  />
                </div>
              </TiltCard>
              <h3 className="display mt-6 text-2xl">{p.title}</h3>
              <p className="mt-2 max-w-prose leading-relaxed">{p.blurb}</p>
              <p className="mt-2 text-sm text-muted">{p.tags.join(", ")}</p>
              <p className="mt-3 flex gap-6 font-semibold">
                {p.live && (
                  <a className="link" href={p.live} target="_blank" rel="noreferrer">
                    Open {p.title}
                  </a>
                )}
                {p.repo && (
                  <a
                    className="link"
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${p.title} code`}
                  >
                    View code
                  </a>
                )}
                {!p.live && !p.repo && (
                  <span className="font-normal text-muted">Not public yet</span>
                )}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-5 pb-20 sm:px-10 sm:pb-28">
        <h2 className="display text-4xl sm:text-6xl">About</h2>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed">
          I&apos;m {site.name}, a web developer. {site.tagline}
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">I work with {stack.join(", ")}.</p>
      </section>

      <section id="contact" className="bg-ink text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-10 sm:py-28">
          <h2 className="display text-4xl sm:text-6xl">Have something to build?</h2>
          <ul className="mt-10 flex flex-col gap-5 text-xl sm:text-2xl">
            <li>
              <a className="link break-all" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            {site.whatsapp && (
              <li>
                <a className="link" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
                  Message me on WhatsApp
                </a>
              </li>
            )}
            <li>
              <a className="link" href={site.github} target="_blank" rel="noreferrer">
                See my GitHub
              </a>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
