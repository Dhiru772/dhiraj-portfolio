import ContactForm from "./ContactForm";
import Reveal from "../site/Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="sun-glow" aria-hidden="true" />

      <div className="shell relative py-24 md:py-36">
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-6">
            <p className="t-label">04 — Say hello</p>
            <h2 className="t-display mt-6 max-w-lg text-text">
              Good things start with a message.
            </h2>

            <a
              href="mailto:dhirajsharma9848@gmail.com"
              className="link-ember mt-8 inline-block font-serif text-[1.25rem] md:text-[1.4rem]"
            >
              dhirajsharma9848@gmail.com
            </a>

            <p className="t-note mt-6 max-w-xs">
              Freelance work, a question about something I wrote, or just a song
              recommendation — all welcome.
            </p>

            <div className="mt-10 flex items-center gap-4 border-t border-line pt-6">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-ember/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
              </span>
              <p className="t-mono uppercase tracking-[0.18em] text-muted">
                Kathmandu · GMT+5:45
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="md:col-span-5 md:col-start-8">
            <div className="rounded-[18px] border border-line bg-surface/60 p-6 backdrop-blur-sm md:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
