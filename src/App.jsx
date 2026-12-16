import React from "react";

const content = {
  id: {
    nav: ["Tentang", "Proyek", "Keahlian", "Kontak"],
    location: "Tabanan, Bali, Indonesia",
    portfolio: "Portofolio · 2026",
    discipline: "Rekayasa Perangkat Lunak",
    intro: "Merancang pengalaman digital yang interaktif — dari simulasi imersif hingga aplikasi yang membantu keseharian.",
    seeWork: "Lihat karya saya",
    scrollHint: "Gulir untuk mengenal saya",
    aboutLabel: "Tentang saya",
    aboutTitle: "Menyatukan teknologi dan pengalaman manusia.",
    aboutFirst: "Saya mahasiswa tingkat akhir D4 Teknologi Rekayasa Perangkat Lunak di Universitas Pendidikan Ganesha. Saya senang membangun solusi yang terasa nyata — baik di ruang virtual, perangkat mobile, maupun web.",
    aboutSecond: "Fokus saya mencakup pengembangan WebXR, aplikasi Flutter, serta sistem web full-stack. Saya juga tertarik pada arsitektur perangkat lunak, pengujian kualitas, computer vision, dan IoT.",
    study: "Program studi",
    university: "Universitas",
    period: "Periode",
    periodValue: "2023 — Sekarang",
    workLabel: "Pilihan karya",
    workSubtitle: "Proyek yang saya kerjakan selama studi dan eksplorasi teknologi.",
    projects: [
      { title: "Simulasi VR Pembidaian Fraktur Femur", category: "GUSKA Project · Skripsi", period: "Feb 2026 — Sekarang", description: "Simulasi prosedur pembidaian fraktur femur berbasis WebXR. Mengembangkan interaksi hand-tracking dan validasi tahapan prosedur secara real-time untuk Meta Quest 2.", stack: ["Unity", "WebXR", "Blender", "Meta Quest 2"] },
      { title: "Undangan Pernikahan Bali Dinamis", category: "Full-Stack Web", period: "Feb 2026", description: "Platform undangan digital bernuansa Bali dengan kustomisasi template dan unggah foto klien secara dinamis.", stack: ["Laravel", "React", "REST API"] },
      { title: "Deteksi Objek Real-Time", category: "Computer Vision · Praktikum", period: "Jan — Mei 2026", description: "Membangun sistem deteksi objek real-time menggunakan Python 3.12 dan model YOLOv8 dengan dataset COCO.", stack: ["Python 3.12", "YOLOv8", "Computer Vision"] },
      { title: "Otomatisasi Penyiraman Tanaman", category: "IoT · Sistem tertanam", period: "Jan — Mei 2026", description: "Merancang sistem penyiraman otomatis berbasis servo dan sensor suhu DHT11 untuk merespons kondisi lingkungan.", stack: ["ESP32", "Servo", "DHT11"] },
      { title: "Timbangan Gantung Digital", category: "IoT · Transfer data real-time", period: "Jan — Mei 2026", description: "Membangun timbangan gantung digital menggunakan sensor HX711 dan load cell, dengan transfer data secara real-time.", stack: ["ESP32", "HX711", "Load Cell", "Real-time"] },
      { title: "UMKM Connect", category: "Aplikasi mobile", period: "Jun — Jul 2025", description: "Aplikasi mobile lintas platform dengan pengelolaan state Provider dan Bloc/Cubit serta integrasi API.", stack: ["Flutter", "Provider", "Bloc / Cubit"] },
    ],
    skillsLabel: "Keahlian",
    skillsSubtitle: "Teknologi dan tools yang saya gunakan untuk membawa ide menjadi produk.",
    skillGroups: [
      { title: "Game & XR", skills: ["Unity 2022.3 / Unity 6", "Blender · Modeling & Rigging", "WebXR", "Meta Quest 2"] },
      { title: "Frontend & Mobile", skills: ["React", "Flutter", "Bloc / Cubit", "Provider", "HTML / CSS"] },
      { title: "Backend & API", skills: ["Laravel", "RESTful API", "Python 3.12"] },
      { title: "AI & IoT", skills: ["YOLOv8", "ESP32 & DHT11", "HX711 & Load Cell"] },
    ],
    experienceLabel: "Pengalaman",
    experienceTitle: "Tim Observasi Layanan Sosial",
    experienceOrg: "Dinas Sosial Kabupaten Buleleng",
    experienceDate: "Des 2025",
    experienceDescription: "Observasi lapangan dan wawancara terstruktur terkait alur pelayanan serta penanganan lansia bersama tim.",
    educationTitle: "Universitas Pendidikan Ganesha",
    educationProgram: "D4 Teknologi Rekayasa Perangkat Lunak",
    educationDate: "Agu 2023 — Sekarang",
    educationDescription: "Mata kuliah relevan: Pemrograman Mobile, SOA, Computer Vision, Jaringan Saraf Tiruan, dan Sistem Tertanam (IoT).",
    contactLabel: "Kontak",
    contactEyebrow: "Ada ide untuk diwujudkan?",
    contactTitle: "Mari buat sesuatu",
    contactTitleAccent: "yang bermakna.",
    footer: "Dirancang dengan rasa ingin tahu.",
    backToTop: "Kembali ke atas",
    portraitLabels: ["Formal", "Leader", "Kampus", "Alam terbuka"],
    portraitHint: "Klik untuk membalik",
    socialLabel: "Ikuti saya",
  },
  en: {
    nav: ["About", "Projects", "Skills", "Contact"],
    location: "Tabanan, Bali, Indonesia",
    portfolio: "Portfolio · 2026",
    discipline: "Software Engineering",
    intro: "Designing interactive digital experiences — from immersive simulations to applications that make everyday life easier.",
    seeWork: "Explore my work",
    scrollHint: "Scroll to know me",
    aboutLabel: "About me",
    aboutTitle: "Bridging technology and human experience.",
    aboutFirst: "I am a final-year D4 Software Engineering Technology student at Universitas Pendidikan Ganesha. I enjoy building practical solutions for virtual reality, mobile, and web.",
    aboutSecond: "My focus includes WebXR, Flutter applications, and full-stack web systems. I am also interested in software architecture, quality testing, computer vision, and IoT.",
    study: "Program",
    university: "University",
    period: "Period",
    periodValue: "2023 — Present",
    workLabel: "Selected work",
    workSubtitle: "Projects I have built throughout my studies and technology explorations.",
    projects: [
      { title: "VR Femur Fracture Splinting Simulation", category: "GUSKA Project · Thesis", period: "Feb 2026 — Present", description: "A WebXR simulation for femur fracture splinting procedures, featuring hand tracking and real-time step validation for Meta Quest 2.", stack: ["Unity", "WebXR", "Blender", "Meta Quest 2"] },
      { title: "Dynamic Balinese Wedding Invitation", category: "Full-Stack Web", period: "Feb 2026", description: "A Balinese-themed digital invitation platform with customizable templates and dynamic client photo uploads.", stack: ["Laravel", "React", "REST API"] },
      { title: "Real-Time Object Detection", category: "Computer Vision · Lab", period: "Jan — May 2026", description: "Built a real-time object detection system using Python 3.12 and YOLOv8 with the COCO dataset.", stack: ["Python 3.12", "YOLOv8", "Computer Vision"] },
      { title: "Automated Plant Watering", category: "IoT · Embedded Systems", period: "Jan — May 2026", description: "Designed an automatic watering system with a servo and DHT11 temperature sensor to respond to environmental conditions.", stack: ["ESP32", "Servo", "DHT11"] },
      { title: "Digital Hanging Scale", category: "IoT · Real-Time Data Transfer", period: "Jan — May 2026", description: "Built a digital hanging scale using an HX711 sensor and load cell, with real-time data transfer.", stack: ["ESP32", "HX711", "Load Cell", "Real-time"] },
      { title: "UMKM Connect", category: "Mobile Application", period: "Jun — Jul 2025", description: "A cross-platform mobile app using Provider and Bloc/Cubit for state management and API integration.", stack: ["Flutter", "Provider", "Bloc / Cubit"] },
    ],
    skillsLabel: "Skills",
    skillsSubtitle: "Tools and technologies I use to turn ideas into products.",
    skillGroups: [
      { title: "Game & XR", skills: ["Unity 2022.3 / Unity 6", "Blender · Modeling & Rigging", "WebXR", "Meta Quest 2"] },
      { title: "Frontend & Mobile", skills: ["React", "Flutter", "Bloc / Cubit", "Provider", "HTML / CSS"] },
      { title: "Backend & APIs", skills: ["Laravel", "RESTful API", "Python 3.12"] },
      { title: "AI & IoT", skills: ["YOLOv8", "ESP32 & DHT11", "HX711 & Load Cell"] },
    ],
    experienceLabel: "Experience",
    experienceTitle: "Social Services Observation Team",
    experienceOrg: "Buleleng Regency Social Services Office",
    experienceDate: "Dec 2025",
    experienceDescription: "Conducted field observation and structured interviews about service processes and elder care with a student team.",
    educationTitle: "Universitas Pendidikan Ganesha",
    educationProgram: "D4 Software Engineering Technology",
    educationDate: "Aug 2023 — Present",
    educationDescription: "Relevant coursework: Mobile Programming, SOA, Computer Vision, Neural Networks, and Embedded Systems (IoT).",
    contactLabel: "Contact",
    contactEyebrow: "Have an idea in mind?",
    contactTitle: "Let’s make something",
    contactTitleAccent: "that matters.",
    footer: "Made with curiosity.",
    backToTop: "Back to top",
    portraitLabels: ["Formal", "Leader", "Campus", "Outdoors"],
    portraitHint: "Click to flip",
    socialLabel: "Follow me",
  },
};

const portraits = [
  "/images/portrait-01-formal.jpg",
  "/images/portrait-02-leader.jpg",
  "/images/portrait-03-campus.jpg",
  "/images/portrait-04-outdoor.jpg",
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M3.3 12.7 12.7 3.3M4.2 3.3h8.5v8.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function SocialIcon({ name }) {
  if (name === "instagram") {
    return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" /><circle cx="17.5" cy="6.8" r="1" fill="currentColor" /></svg>;
  }
  if (name === "github") {
    return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .9a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.12.08 1.72 1.15 1.72 1.15 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.25-5.11 5.53.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .9Z" /></svg>;
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.33V8.98h3.42v1.57h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.28 2.37 4.28 5.45v6.3ZM5.31 7.42a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.09 20.45H3.53V8.98h3.56v11.47ZM22.22 0H1.77C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.44c.98 0 1.79-.77 1.79-1.73V1.73C24 .77 23.2 0 22.22 0Z" /></svg>;
}

function SectionLink({ to, onNavigate, children, ...props }) {
  return (
    <a
      href={to ? `/${to}` : "/"}
      onClick={(event) => {
        event.preventDefault();
        onNavigate(to);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

function App() {
  const [photoIndex, setPhotoIndex] = React.useState(0);
  const [language, setLanguage] = React.useState(() => localStorage.getItem("portfolio-language") === "en" ? "en" : "id");
  const [theme, setTheme] = React.useState(() => localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light");
  const t = content[language];

  const navigate = React.useCallback((slug) => {
    const path = slug ? `/${slug}` : "/";
    if (window.location.pathname !== path) window.history.pushState({}, "", path);
    if (slug) document.getElementById(slug)?.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  React.useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("portfolio-language", language);
  }, [language]);

  React.useLayoutEffect(() => {
    const sectionIds = ["tentang", "proyek", "keahlian", "kontak"];
    window.history.scrollRestoration = "manual";
    const scrollToCurrentPath = () => {
      const slug = window.location.pathname.slice(1);
      if (sectionIds.includes(slug)) {
        document.getElementById(slug)?.scrollIntoView();
      } else if (slug === "") {
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener("popstate", scrollToCurrentPath);
    scrollToCurrentPath();
    return () => window.removeEventListener("popstate", scrollToCurrentPath);
  }, []);

  React.useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="site-header">
        <SectionLink className="wordmark" to="" onNavigate={navigate} aria-label={language === "id" ? "Kembali ke beranda" : "Back to home"}>
          BP<span>.</span>
        </SectionLink>
        <nav aria-label={language === "id" ? "Navigasi utama" : "Main navigation"}>
          {["tentang", "proyek", "keahlian", "kontak"].map((slug, index) => (
            <SectionLink key={slug} to={slug} onNavigate={navigate}>{t.nav[index]}</SectionLink>
          ))}
        </nav>
        <div className="header-tools">
          <span className="header-location"><span className="location-dot" />{t.location}</span>
          <button className="setting-button language-toggle" type="button" aria-label="Switch language" onClick={() => setLanguage((current) => current === "id" ? "en" : "id")}>
            <span className={language === "id" ? "setting-active" : ""}>ID</span><span className="setting-separator">/</span><span className={language === "en" ? "setting-active" : ""}>EN</span>
          </button>
          <button className="setting-button theme-toggle" type="button" aria-label={theme === "light" ? "Aktifkan mode gelap" : "Aktifkan mode terang"} aria-pressed={theme === "dark"} onClick={() => setTheme((current) => current === "light" ? "dark" : "light")}>
            <span aria-hidden="true">{theme === "light" ? "☾" : "☼"}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero page-width" id="beranda">
          <div className="hero-body">
            <div className="hero-copy">
              <p className="eyebrow"><span>{t.portfolio}</span> {t.discipline}</p>
              <h1 aria-label="Gusti Putu Bagus Eka Prastanto">
                <span className="name-line">Gusti Putu</span>
                <span className="name-line">Bagus Eka</span>
                <span className="name-line name-highlight">Prastanto.</span>
              </h1>
              <div className="hero-bottom">
                <p className="hero-description">
                  {t.intro}
                </p>
                <SectionLink className="text-link" to="proyek" onNavigate={navigate}>
                  {t.seeWork} <span className="link-arrow">↓</span>
                </SectionLink>
              </div>
            </div>
            <div className="hero-portrait">
              <button
                className="portrait-switch"
                type="button"
                aria-label={`${t.portraitLabels[photoIndex]} — ${t.portraitHint}`}
                onClick={() => setPhotoIndex((current) => (current + 1) % portraits.length)}
              >
                <span className="portrait-stage" aria-hidden="true">
                  {portraits.map((portrait, index) => (
                    <span className={`portrait-face${index === photoIndex ? " portrait-face-active" : ""}`} key={portrait} style={{ "--photo-index": index }}>
                      <img src={portrait} alt="" />
                    </span>
                  ))}
                </span>
              </button>
              <div className="portrait-caption">
                <span className="portrait-count">0{photoIndex + 1} <span>/ 04</span></span>
                <span>{t.portraitLabels[photoIndex]}</span>
                <span className="portrait-hint">{t.portraitHint} <span aria-hidden="true">↻</span></span>
              </div>
            </div>
          </div>
          <div className="hero-meta">
            <span>01 — 06</span>
            <span>WebXR&nbsp; / &nbsp;Mobile&nbsp; / &nbsp;Web</span>
            <SectionLink to="tentang" onNavigate={navigate}>{t.scrollHint} <span>↓</span></SectionLink>
          </div>
        </section>

        <section className="about section-wrap" id="tentang">
          <div className="section-label reveal"><span>01</span> {t.aboutLabel}</div>
          <div className="about-content reveal">
            <h2>{t.aboutTitle}</h2>
            <div className="about-detail">
              <p>{t.aboutFirst}</p>
              <p>{t.aboutSecond}</p>
            </div>
          </div>
          <div className="about-facts reveal">
            <div><span>{t.study}</span><strong>D4 Teknologi Rekayasa<br />Perangkat Lunak</strong></div>
            <div><span>{t.university}</span><strong>Universitas Pendidikan<br />Ganesha</strong></div>
            <div><span>{t.period}</span><strong>{t.periodValue}</strong></div>
          </div>
        </section>

        <section className="projects section-wrap" id="proyek">
          <div className="section-heading reveal">
            <div className="section-label"><span>02</span> {t.workLabel}</div>
            <p>{t.workSubtitle}</p>
          </div>
          <div className="project-list">
            {t.projects.map((project, index) => (
              <article className="project-card reveal" key={project.title}>
                <span className="project-number">0{index + 1}</span>
                <div className="project-main">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tag-list">
                    {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
                  </div>
                </div>
                <span className="project-period">{project.period}</span>
                {index < 2 ? (
                  <a className="project-mark" href={index === 0 ? "https://simulasi-bidai-femur.guska.my.id/" : "https://undanganku.guska.my.id/Engagement-Andika-Savita-to=Bagus+Eka"} target="_blank" rel="noreferrer" aria-label={language === "id" ? `Buka ${project.title}` : `Open ${project.title}`}><ArrowIcon /></a>
                ) : <span className="project-mark" aria-hidden="true"><ArrowIcon /></span>}
              </article>
            ))}
          </div>
        </section>

        <section className="skills section-wrap" id="keahlian">
          <div className="section-heading reveal">
            <div className="section-label"><span>03</span> {t.skillsLabel}</div>
            <p>{t.skillsSubtitle}</p>
          </div>
          <div className="skills-grid">
            {t.skillGroups.map((group, index) => (
              <div className="skill-group reveal" key={group.title}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="experience section-wrap">
          <div className="section-label reveal"><span>04</span> {t.experienceLabel}</div>
          <div className="experience-row reveal">
            <div><h3>{t.experienceTitle}</h3><p>{t.experienceOrg}</p></div>
            <span>{t.experienceDate}</span>
            <p className="experience-description">{t.experienceDescription}</p>
          </div>
          <div className="education-row reveal">
            <div><h3>{t.educationTitle}</h3><p>{t.educationProgram}</p></div>
            <span>{t.educationDate}</span>
            <p className="experience-description">{t.educationDescription}</p>
          </div>
        </section>

        <section className="contact section-wrap" id="kontak">
          <div className="section-label reveal"><span>05</span> {t.contactLabel}</div>
          <div className="contact-content reveal">
            <p className="eyebrow">{t.contactEyebrow}</p>
            <h2>{t.contactTitle}<br /><span>{t.contactTitleAccent}</span></h2>
            <a className="email-link" href="mailto:baguseka9125@gmail.com">baguseka9125@gmail.com <ArrowIcon /></a>
          </div>
          <div className="contact-details reveal">
            <p className="social-label">{t.socialLabel}</p>
            <div className="social-links">
              <a href="https://www.instagram.com/bagus.eka_/" target="_blank" rel="noreferrer" aria-label="Instagram @bagus.eka_"><SocialIcon name="instagram" /><span>Instagram</span></a>
              <a href="https://github.com/GHXST-Guska" target="_blank" rel="noreferrer" aria-label="GitHub GHXST-Guska"><SocialIcon name="github" /><span>GitHub</span></a>
              <a href="https://www.linkedin.com/in/bagus-eka-prastanto/" target="_blank" rel="noreferrer" aria-label="LinkedIn Bagus Eka Prastanto"><SocialIcon name="linkedin" /><span>LinkedIn</span></a>
            </div>
            <p className="contact-location"><span className="location-dot" />{t.location}</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <SectionLink className="wordmark" to="" onNavigate={navigate}>BP<span>.</span></SectionLink>
        <p>{t.footer} © {new Date().getFullYear()} Gusti Putu Bagus Eka Prastanto.</p>
        <a className="footer-email" href="mailto:baguseka9125@gmail.com">baguseka9125@gmail.com</a>
        <SectionLink className="footer-top-link" to="" onNavigate={navigate}>{t.backToTop} ↑</SectionLink>
      </footer>
    </>
  );
}

export default App;
