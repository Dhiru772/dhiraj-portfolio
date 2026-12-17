import ContactForm from "./ContactForm";
import Reveal from "../site/Reveal";

export default function Contact() {
  return (
    <section id="contact" className="shell pb-24 md:pb-32">
      <Reveal>
        <div className="grid gap-12 border-t border-line pt-10 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <p className="t-label">04 — Say hello</p>
            <h2 className="t-h1 mt-6">
              Good things start
              <br />
              with a message.
            </h2>

            <a
              href="mailto:dhirajsharma9848@gmail.com"
              className="link-ember t-lead mt-8 inline-block"
            >
              dhirajsharma9848@gmail.com
            </a>

            <p className="t-note mt-6 max-w-xs">
              Freelance work, a question about something I wrote, or just a song
              recommendation — all welcome.
            </p>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <ContactForm />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
