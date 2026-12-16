import React from "react";

const projects = [
  {
    number: "01",
    title: "Simulasi VR Pembidaian Fraktur Femur",
    category: "GUSKA Project · Skripsi",
    period: "Feb 2026 — Sekarang",
    description:
      "Simulasi prosedur pembidaian fraktur femur berbasis WebXR. Mengembangkan interaksi hand-tracking dan validasi tahapan prosedur secara real-time untuk Meta Quest 2.",
    stack: ["Unity", "WebXR", "Blender", "Meta Quest 2"],
  },
  {
    number: "02",
    title: "Undangan Pernikahan Bali Dinamis",
    category: "Full-Stack Web",
    period: "Feb 2026",
    description:
      "Platform undangan digital bernuansa Bali dengan kustomisasi template dan unggah foto klien secara dinamis.",
    stack: ["Laravel", "React", "REST API"],
  },
  {
    number: "03",
    title: "Sistem Layanan Berorientasi Arsitektur",
    category: "Backend · Kolaborasi tim",
    period: "Okt 2025 — Jan 2026",
    description:
      "Merancang layanan RESTful API terdistribusi untuk pertukaran data antar-sistem, lalu menguji performa dan beban server menggunakan Locust.",
    stack: ["RESTful API", "SOA", "Locust"],
  },
  {
    number: "04",
    title: "Deteksi Objek Real-Time & Kalibrasi IoT",
    category: "Praktikum · Riset teknis",
    period: "Jan — Mei 2026",
    description:
      "Membangun deteksi objek real-time dengan YOLOv8 serta mengkalibrasi sistem sensor berat ESP32 dan load cell HX711.",
    stack: ["Python", "YOLOv8", "ESP32", "HX711"],
  },
  {
    number: "05",
    title: "UMKM Connect",
    category: "Aplikasi mobile",
    period: "Jun — Jul 2025",
    description:
      "Aplikasi mobile lintas platform dengan pengelolaan state Provider dan Bloc/Cubit serta konsumsi API menggunakan Dio.",
    stack: ["Flutter", "Provider", "Bloc / Cubit", "Dio"],
  },
];

const skillGroups = [
  {
    title: "Game & XR",
    skills: ["Unity 2022.3 / Unity 6", "Blender · Modeling & Rigging", "WebXR", "Meta Quest 2"],
  },
  {
    title: "Frontend & Mobile",
    skills: ["React", "Flutter", "Bloc / Cubit", "Provider", "Dio", "HTML / CSS"],
  },
  {
    title: "Backend & API",
    skills: ["Laravel", "RESTful API", "SOA", "Python 3.12"],
  },
  {
    title: "AI, IoT & Quality",
    skills: ["YOLOv8", "ESP32 & HX711", "Locust", "Black Box", "ISO 25010"],
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M3.3 12.7 12.7 3.3M4.2 3.3h8.5v8.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function App() {
  const [isSecondPhoto, setIsSecondPhoto] = React.useState(false);

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#beranda" aria-label="Kembali ke beranda">
          BP<span>.</span>
        </a>
        <nav aria-label="Navigasi utama">
          <a href="#tentang">Tentang</a>
          <a href="#proyek">Proyek</a>
          <a href="#keahlian">Keahlian</a>
          <a href="#kontak">Kontak</a>
        </nav>
        <a className="header-location" href="https://undiksha.ac.id/" target="_blank" rel="noreferrer">
          <span className="location-dot" />
          Buleleng, Bali
          <ArrowIcon />
        </a>
      </header>

      <main>
        <section className="hero page-width" id="beranda">
          <div className="hero-body">
            <div className="hero-copy">
              <p className="eyebrow"><span>Portofolio · 2026</span> Rekayasa Perangkat Lunak</p>
              <h1 aria-label="Gusti Putu Bagus Eka Prastanto">
                <span className="name-line">Gusti Putu</span>
                <span className="name-line">Bagus Eka</span>
                <span className="name-line name-highlight">Prastanto.</span>
              </h1>
              <div className="hero-bottom">
                <p className="hero-description">
                  Merancang pengalaman digital yang interaktif — dari simulasi imersif hingga aplikasi yang membantu keseharian.
                </p>
                <a className="text-link" href="#proyek">
                  Lihat karya saya <span className="link-arrow">↓</span>
                </a>
              </div>
            </div>
            <div className="hero-portrait">
              <button
                className={`portrait-switch${isSecondPhoto ? " is-flipped" : ""}`}
                type="button"
                aria-label={isSecondPhoto ? "Ganti ke foto di kampus" : "Ganti ke foto di alam terbuka"}
                aria-pressed={isSecondPhoto}
                onClick={() => setIsSecondPhoto((current) => !current)}
              >
                <span className="portrait-stage" aria-hidden="true">
                  <span className="portrait-face portrait-face-front">
                    <img src="/images/bagus-portrait-1.jpg" alt="" />
                  </span>
                  <span className="portrait-face portrait-face-back">
                    <img src="/images/bagus-portrait-2.jpg" alt="" />
                  </span>
                </span>
              </button>
              <div className="portrait-caption">
                <span className="portrait-count">{isSecondPhoto ? "02" : "01"} <span>/ 02</span></span>
                <span>{isSecondPhoto ? "Di alam terbuka" : "Di lingkungan kampus"}</span>
                <span className="portrait-hint">Klik foto <span aria-hidden="true">↻</span></span>
              </div>
            </div>
          </div>
          <div className="hero-meta">
            <span>01 — 05</span>
            <span>WebXR&nbsp; / &nbsp;Mobile&nbsp; / &nbsp;Web</span>
            <a href="#tentang">Gulir untuk mengenal saya <span>↓</span></a>
          </div>
        </section>

        <section className="about section-wrap" id="tentang">
          <div className="section-label"><span>01</span> Tentang saya</div>
          <div className="about-content">
            <h2>Menyatukan teknologi dan pengalaman manusia.</h2>
            <div className="about-detail">
              <p>
                Saya mahasiswa tingkat akhir D4 Teknologi Rekayasa Perangkat Lunak di Universitas Pendidikan Ganesha. Saya senang membangun solusi yang terasa nyata — baik di ruang virtual, perangkat mobile, maupun web.
              </p>
              <p>
                Fokus saya mencakup pengembangan WebXR, aplikasi Flutter, serta sistem web full-stack. Saya juga tertarik pada arsitektur perangkat lunak, pengujian kualitas, computer vision, dan IoT.
              </p>
              <a className="underlined-link" href="https://undiksha.ac.id/" target="_blank" rel="noreferrer">
                Universitas Pendidikan Ganesha <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="about-facts">
            <div><span>Program studi</span><strong>D4 Teknologi Rekayasa<br />Perangkat Lunak</strong></div>
            <div><span>Universitas</span><strong>Universitas Pendidikan<br />Ganesha</strong></div>
            <div><span>Periode</span><strong>2023 — Sekarang</strong></div>
            <div><span>NIM</span><strong>2355011007</strong></div>
          </div>
        </section>

        <section className="projects section-wrap" id="proyek">
          <div className="section-heading">
            <div className="section-label"><span>02</span> Pilihan karya</div>
            <p>Proyek yang saya kerjakan selama studi dan eksplorasi teknologi.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <span className="project-number">{project.number}</span>
                <div className="project-main">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tag-list">
                    {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
                  </div>
                </div>
                <span className="project-period">{project.period}</span>
                <span className="project-mark" aria-hidden="true"><ArrowIcon /></span>
              </article>
            ))}
          </div>
        </section>

        <section className="skills section-wrap" id="keahlian">
          <div className="section-heading">
            <div className="section-label"><span>03</span> Keahlian</div>
            <p>Teknologi dan tools yang saya gunakan untuk membawa ide menjadi produk.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <div className="skill-group" key={group.title}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="experience section-wrap">
          <div className="section-label"><span>04</span> Pengalaman</div>
          <div className="experience-row">
            <div><h3>Tim Observasi Layanan Sosial</h3><p>Dinas Sosial Kabupaten Buleleng</p></div>
            <span>Des 2025</span>
            <p className="experience-description">Observasi lapangan dan wawancara terstruktur terkait alur pelayanan serta penanganan lansia bersama tim.</p>
          </div>
          <div className="education-row">
            <div><h3>Universitas Pendidikan Ganesha</h3><p>D4 Teknologi Rekayasa Perangkat Lunak</p></div>
            <span>Agu 2023 — Sekarang</span>
            <p className="experience-description">Mata kuliah relevan: Pemrograman Mobile, SOA, Computer Vision, Jaringan Saraf Tiruan, dan Sistem Tertanam (IoT).</p>
          </div>
        </section>

        <section className="contact section-wrap" id="kontak">
          <div className="section-label"><span>05</span> Kontak</div>
          <div className="contact-content">
            <p className="eyebrow">Ada ide untuk diwujudkan?</p>
            <h2>Mari buat sesuatu<br /><span>yang bermakna.</span></h2>
            <p className="contact-note">Detail email, nomor telepon, dan tautan profesional belum tersedia di CV.</p>
          </div>
          <a className="contact-location" href="https://undiksha.ac.id/" target="_blank" rel="noreferrer">
            <span className="location-dot" />Buleleng, Bali<ArrowIcon />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#beranda">BP<span>.</span></a>
        <p>Dirancang dengan rasa ingin tahu. © {new Date().getFullYear()} Gusti Putu Bagus Eka Prastanto.</p>
        <a href="#beranda">Kembali ke atas ↑</a>
      </footer>
    </>
  );
}

export default App;
