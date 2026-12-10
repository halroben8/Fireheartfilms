"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  approach,
  company,
  featuredProjects,
  gallery,
  heroMedia,
  reelVideos,
  services,
  team,
  videoReel,
} from "./site-content";

const navItems = [
  ["Home", "home"],
  ["Work", "work"],
  ["Reel", "reel"],
  ["Services", "services"],
  ["About", "about"],
  ["Gallery", "gallery"],
  ["Contact", "contact"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const [activeReel, setActiveReel] = useState<number | null>(null);
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const year = useMemo(() => new Date().getFullYear(), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (activeImage === null) return;
      if (event.key === "Escape") setActiveImage(null);
      if (event.key === "ArrowRight") setActiveImage((activeImage + 1) % gallery.length);
      if (event.key === "ArrowLeft") setActiveImage((activeImage - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeImage]);

  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!data.get("name") || !data.get("email") || !data.get("description") || !data.get("consent")) {
      setFormState("error");
      return;
    }
    setFormState("sending");
    try {
      const response = await fetch("https://formsubmit.co/ajax/michael.benia@mail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New Fireheart Films project inquiry from ${data.get("name")}`,
          _cc: "Dakotaward11@gmail.com",
          _replyto: data.get("email"),
          _template: "table",
          _captcha: "false",
          Name: data.get("name"),
          Email: data.get("email"),
          Phone: data.get("phone") || "",
          Organization: data.get("organization") || "",
          "Project type": data.get("projectType") || "",
          "Estimated timeline": data.get("timeline") || "",
          "Estimated budget": data.get("budget") || "",
          "Reference link": data.get("reference") || "",
          "Project description": data.get("description"),
        }),
      });
      if (!response.ok) throw new Error("Inquiry send failed");
      setFormState("success");
      form.reset();
    } catch {
      setFormState("error");
    }
  };

  const socialLinks = Object.entries(company.social).filter(([, url]) => Boolean(url));

  return (
    <>
      <header className="site-nav" aria-label="Primary navigation">
        <a className="brand" href="#home" aria-label="Fireheart Films home">
          <span className="brand-mark">F</span>
          <span>Fireheart Films</span>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <video
            className="hero-video"
            src={heroMedia.video}
            poster={heroMedia.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Fireheart Films cinematic banner reel"
          />
          <div className="hero-shade" />
          <a className="scroll-cue" href="#tagline" aria-label="Scroll to Fireheart Films introduction">
            <span />
          </a>
        </section>

        <section className="hero-intro" id="tagline" aria-label="Fireheart Films tagline">
          <p className="eyebrow">Independent film production - Kingston, Ontario</p>
          <h1>{company.tagline}</h1>
          <p className="hero-disciplines">{company.disciplines}</p>
          <div className="hero-actions">
            <a className="button primary" href="#work">
              View Our Work
            </a>
            <a className="button secondary" href="#contact">
              Start a Project
            </a>
          </div>
        </section>

        <section className="section intro-band" aria-label="Fireheart Films overview">
          <div className="section-kicker">Production with purpose</div>
          <div className="intro-grid">
            <h2>Documentary truth, cinematic force, and stories built through trust.</h2>
            <p>{company.description}</p>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="section-heading">
            <p className="section-kicker">Featured Work</p>
            <h2>Films shaped around people, place, and memory.</h2>
          </div>
          <div className="featured-grid">
            {featuredProjects.map((project, index) => (
              <article className={index === 0 ? "project-card project-card-large" : "project-card"} key={project.title}>
                <img src={project.image} alt="" loading={index === 0 ? "eager" : "lazy"} />
                <div className="project-copy">
                  <span>{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <a href="#contact">Discuss a similar project</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section reel-section" id="reel">
          <div className="section-heading">
            <p className="section-kicker">{videoReel.type}</p>
            <h2>{videoReel.title}</h2>
            {videoReel.description && <p>{videoReel.description}</p>}
          </div>
          <div className="reel-grid">
            {reelVideos.map((video, index) => (
              <article className={index === reelVideos.length - 1 ? "reel-card reel-card-wide" : "reel-card"} key={video.title}>
                <button type="button" className="reel-poster" onClick={() => setActiveReel(index)} aria-label={`Play ${video.title}`}>
                  <img src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" />
                  <span className="play-button small">
                    <span />
                  </span>
                </button>
                <div className="reel-card-copy">
                  <span>{video.type}</span>
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                  <button type="button" onClick={() => setActiveReel(index)}>
                    Play YouTube clip
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-heading">
            <p className="section-kicker">Services</p>
            <h2>From first conversation to final delivery.</h2>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-image">
            <img src="/media/images/canoe-camera.webp" alt="Fireheart Films camera setup in a cultural exhibit" loading="lazy" />
          </div>
          <div className="about-copy">
            <p className="section-kicker">About Fireheart Films</p>
            <h2>Fireheart Films is a creative partnership built around meaningful stories and striking imagery.</h2>
            <p>
              Founded by filmmakers Dakota Ward and Michael Benia, Fireheart Films combines cinematography, writing,
              cultural knowledge, technical production, and a deep respect for the people whose stories appear on screen.
            </p>
            <p>
              From early development and research through production, editing, and final delivery, every project is
              approached with curiosity, creativity, and purpose.
            </p>
            <div className="team-grid">
              {team.map((person) => (
                <article className="team-card" key={person.name}>
                  <img src={person.image} alt="" loading="lazy" />
                  <div>
                    <h3>{person.name}</h3>
                    <strong>{person.role}</strong>
                    <p>{person.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section approach-section">
          <div className="section-heading">
            <p className="section-kicker">Our Approach</p>
            <h2>A production process built for trust and momentum.</h2>
          </div>
          <div className="approach-list">
            {approach.map(([title, description], index) => (
              <article key={title}>
                <span>{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section gallery-section" id="gallery">
          <div className="section-heading">
            <p className="section-kicker">Gallery</p>
            <h2>On set, on location, and close to the story.</h2>
          </div>
          <div className="gallery-grid">
            {gallery.map((image, index) => (
              <button className="gallery-item" key={image.src} type="button" onClick={() => setActiveImage(index)}>
                <img src={image.src} alt={image.alt} loading="lazy" />
                <span>{image.category}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-copy">
            <p className="section-kicker">Start a Project</p>
            <h2>Have a story worth telling?</h2>
            <p>
              Whether you are developing a documentary, music video, commercial, narrative project, or community film,
              Fireheart Films would love to hear about it.
            </p>
            <div className="contact-lines">
              <span>{company.location}</span>
              {company.email && <a href={`mailto:${company.email}`}>{company.email}</a>}
              {company.phone && <a href={`tel:${company.phone}`}>{company.phone}</a>}
            </div>
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <label>
              Name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Phone
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
            <label>
              Organization
              <input name="organization" type="text" autoComplete="organization" />
            </label>
            <label>
              Project type
              <select name="projectType" defaultValue="Documentary">
                <option>Documentary</option>
                <option>Narrative film</option>
                <option>Commercial</option>
                <option>Music video</option>
                <option>Cinematography</option>
                <option>Editing and post-production</option>
              </select>
            </label>
            <label>
              Estimated timeline
              <input name="timeline" type="text" placeholder="Spring shoot, fall delivery, flexible..." />
            </label>
            <label>
              Estimated budget
              <input name="budget" type="text" placeholder="Optional" />
            </label>
            <label>
              Reference link
              <input name="reference" type="url" placeholder="https://..." />
            </label>
            <label className="wide">
              Project description
              <textarea name="description" rows={5} required />
            </label>
            <label className="consent wide">
              <input name="consent" type="checkbox" required />
              <span>I consent to Fireheart Films contacting me about this project.</span>
            </label>
            <button className="button primary wide" type="submit" disabled={formState === "sending"}>
              {formState === "sending" ? "Sending..." : "Send Project Inquiry"}
            </button>
            {formState === "success" && <p className="form-message success">Thank you. Your inquiry has been sent — we will be in touch about your project.</p>}
            {formState === "error" && <p className="form-message error">Something went wrong, or a required field is missing. Please check the form and try again, or email michael.benia@mail.com directly.</p>}
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="brand">
          <span className="brand-mark">F</span>
          <span>Fireheart Films</span>
        </div>
        <span>{company.location}</span>
        <nav aria-label="Footer navigation">
          {navItems.slice(1).map(([label, id]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
          <a href="#contact">Privacy</a>
          <a href="#contact">Accessibility</a>
        </nav>
        {socialLinks.length > 0 && (
          <div className="social-links">
            {socialLinks.map(([name, url]) => (
              <a key={name} href={url} rel="noreferrer" target="_blank">
                {name}
              </a>
            ))}
          </div>
        )}
        <small>Copyright {year} Fireheart Films. All rights reserved.</small>
      </footer>

      {activeImage !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image viewer">
          <button className="lightbox-close" type="button" onClick={() => setActiveImage(null)} aria-label="Close gallery image">
            Close
          </button>
          <button
            className="lightbox-arrow left"
            type="button"
            onClick={() => setActiveImage((activeImage - 1 + gallery.length) % gallery.length)}
            aria-label="Previous image"
          >
            Prev
          </button>
          <img src={gallery[activeImage].src} alt={gallery[activeImage].alt} />
          <button
            className="lightbox-arrow right"
            type="button"
            onClick={() => setActiveImage((activeImage + 1) % gallery.length)}
            aria-label="Next image"
          >
            Next
          </button>
        </div>
      )}

      {activeReel !== null && (
        <div className="video-modal" role="dialog" aria-modal="true" aria-label={`${reelVideos[activeReel].title} video player`}>
          <button className="lightbox-close" type="button" onClick={() => setActiveReel(null)} aria-label="Close video reel">
            Close
          </button>
          <div className="video-player-shell">
            <iframe
              src={`https://www.youtube.com/embed/${reelVideos[activeReel].youtubeId}?autoplay=1&rel=0`}
              title={reelVideos[activeReel].title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
            <h2>{reelVideos[activeReel].title}</h2>
          </div>
        </div>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: company.name,
            address: company.location,
            description: company.description,
            areaServed: "Ontario, Canada",
          }),
        }}
      />
    </>
  );
}
