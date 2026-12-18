import { useEffect, useRef, useState } from 'react'
import ViralesPage from './projects/virales'
import CasaBlancaPage from './projects/casaBlanca'
import GraduatesPage from './projects/graduates'
import profilePhoto from '../Foto de perfil.jpeg'
import hackathonLogo from '../hackathon/Hackathon2026.jpg'
import solacytLogo from '../hackathon/solacyt.png'
import aiApplicationsCertificate from '../certificados/Artificial Intelligence and Applications.png'
import aiTechnologyCertificate from '../certificados/Artificial Intelligence Technology and Applications.png'
import cloudCertificate from '../certificados/HCIA-Cloud Computing V5.5 Course.png'
import databaseCertificate from '../certificados/Database Principles and Applications_ Based on openGauss.png'
import githubAchievementsCertificate from '../certificados/Logros GitHub.jpg'
import searchAiCertificate from '../certificados/Search and AI (Spanish).png'
import './App.css'

const projects = [ViralesPage.project, CasaBlancaPage.project, GraduatesPage.project]
const cvDownloadUrl = `${import.meta.env.BASE_URL}${encodeURIComponent('CV_Porras_Avendaño_Sergio_Ezequiel.pdf')}`
type Project = (typeof projects)[number]

const technologyGroups = [
  { name: 'Backend', items: ['Java EE', 'Node.js', 'Express', 'Python', 'FastAPI', 'APIs REST'] },
  { name: 'Frontend', items: ['React', 'Vite', 'JSF', 'PrimeFaces'] },
  { name: 'Móvil', items: ['Flutter', 'Dart'] },
  { name: 'Datos', items: ['MySQL', 'MongoDB', 'SQLite', 'SQL'] },
  { name: 'Integración y despliegue', items: ['Docker Compose', 'Socket.IO', 'WebSocket', 'Git', 'GitHub'] },
]

const certificates = [
  { title: 'Search and AI (Spanish)', image: searchAiCertificate, isLandscape: false },
  { title: 'HCIA-Cloud Computing V5.5 Course', image: cloudCertificate, isLandscape: false },
  { title: 'Database Principles and Applications: Based on openGauss', image: databaseCertificate, isLandscape: false },
  { title: 'Artificial Intelligence Technology and Applications', image: aiTechnologyCertificate, isLandscape: false },
  { title: 'Artificial Intelligence and Applications', image: aiApplicationsCertificate, isLandscape: false },
  { title: 'Logros GitHub', image: githubAchievementsCertificate, isLandscape: true },
]

type Certificate = (typeof certificates)[number]
type SlideDirection = 'next' | 'previous'

function ArrowUpRightIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9" /></svg>
}

function ArrowDownIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v13m-5-5 5 5 5-5" /></svg>
}

function ArrowLeftIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4m5 5-5-5 5-5" /></svg>
}

function ArrowRightIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5" /></svg>
}

function CloseIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" /></svg>
}

function HeroSection() {
  return (
    <section className="hero section-shell" id="inicio">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot" /> PORTAFOLIO · DESARROLLO DE SOFTWARE</div>
        <h1>Ideas que se convierten en <span>software útil.</span></h1>
        <p className="hero-description">
          Soy Sergio, desarrollador de software enfocado en crear aplicaciones
          web y móviles que resuelven problemas reales.
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href="#proyectos">
            Explorar proyectos <ArrowDownIcon />
          </a>
          <a className="button button-light" href="https://github.com/SergioPorrasA" target="_blank" rel="noreferrer">
            GitHub <ArrowUpRightIcon />
          </a>
        </div>
        <div className="hero-note">
          <span className="note-line" />
          <span className="hero-education">
            Ingeniería en Sistemas Computacionales<br />
            Instituto Tecnológico de Oaxaca
          </span>
        </div>
      </div>
      <div className="hero-art">
        <div className="art-orbit orbit-outer" />
        <div className="art-orbit orbit-inner" />
        <div className="art-cross cross-one">+</div>
        <div className="art-cross cross-two">+</div>
        <div className="art-index">PORTAFOLIO<br />2026</div>
        <div className="profile-portrait">
          <img src={profilePhoto} alt="Sergio Ezequiel Porras Avendaño" />
        </div>
        <div className="hero-sticker"><span>WEB</span><span>·</span><span>MÓVIL</span><span>·</span><span>DATOS</span></div>
        <div className="art-caption">DISEÑAR · CONSTRUIR · MEJORAR</div>
      </div>
      <a className="scroll-cue" href="#proyectos" aria-label="Desplazarse a proyectos">
        <span>DESLIZA PARA EXPLORAR</span><ArrowDownIcon />
      </a>
    </section>
  )
}

function AchievementSection({ onViewVirales }: { onViewVirales: () => void }) {
  return (
    <section className="achievement-section section-shell" aria-labelledby="achievement-heading">
      <div className="achievement-card">
        <div className="achievement-seal" aria-hidden="true">
          <span>HJI</span>
          <i>FINALISTA</i>
        </div>
        <div className="achievement-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> RECONOCIMIENTO</div>
          <h2 id="achievement-heading">
            Finalista del <span>Hackathon Jalisco Internacional</span> de SOLACYT
          </h2>
          <p>Con el proyecto <strong>VIRALES Jalisco</strong> </p>
          <div className="achievement-logos" role="group" aria-label="Hackathon Jalisco Internacional y SOLACYT">
            <div className="achievement-logo-frame achievement-logo-frame-event">
              <img src={hackathonLogo} alt="Hackathon Jalisco Internacional" loading="lazy" />
            </div>
            <div className="achievement-logo-frame achievement-logo-frame-solacyt">
              <img src={solacytLogo} alt="SOLACYT, Sociedad Latinoamericana de Ciencia y Tecnología" loading="lazy" />
            </div>
          </div>
          <div className="achievement-actions">
            <a className="button button-purple" href="#proyectos" onClick={onViewVirales}>
              Ver proyecto VIRALES <ArrowDownIcon />
            </a>
            <a className="achievement-external-link" href="https://www.hackathon.solacyt.org" target="_blank" rel="noreferrer">
              Sitio del Hackathon SOLACYT <ArrowUpRightIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCarousel({
  activeIndex,
  direction,
  isTransitioning,
  onAnimationEnd,
  onSelectProject,
}: {
  activeIndex: number
  direction: SlideDirection
  isTransitioning: boolean
  onAnimationEnd: () => void
  onSelectProject: (index: number, direction: SlideDirection) => void
}) {
  const activeProject = projects[activeIndex]
  const showNextProject = () => onSelectProject(activeIndex + 1, 'next')
  const showPreviousProject = () => onSelectProject(activeIndex - 1, 'previous')

  return (
    <section className="projects-section section-shell" id="proyectos">
      <div className="section-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-number">01</span> TRABAJO SELECCIONADO</div>
          <h2>Algunos de mis Proyectos<span className="heading-period">:</span></h2>
        </div>
        <p>Soluciones digitales para educación, salud pública y comercio.</p>
      </div>
      <div className={`project-carousel ${isTransitioning ? 'is-transitioning' : ''}`} role="region" aria-label="Proyectos destacados">
        <article
          className={`project-card project-slide slide-${direction} ${activeProject.className}`}
          key={activeProject.number}
          aria-live="polite"
          onAnimationEnd={onAnimationEnd}
        >
          <button className="carousel-arrow carousel-arrow-previous" type="button" aria-label="Proyecto anterior" onClick={showPreviousProject}>
            <ArrowLeftIcon />
          </button>
          <div className="project-visual">
            <div className="project-visual-top">
              <span>PROYECTO {activeProject.number}</span>
              <span className="visual-open"><ArrowUpRightIcon /></span>
            </div>
            <img className="project-real-preview" src={activeProject.carouselImage} alt={`Vista real de ${activeProject.name}`} />
            <span className="visual-caption">{activeProject.category}</span>
          </div>
          <div className="project-info">
            <div className="project-info-top">
              <a className="project-link" href={activeProject.repository} target="_blank" rel="noreferrer" aria-label={`Ver repositorio de ${activeProject.name} en GitHub`}>
                Ver repositorio <ArrowUpRightIcon />
              </a>
            </div>
            <h3>{activeProject.name}</h3>
            <p>{activeProject.description}</p>
            <button className="project-details-button" type="button" onClick={() => { window.location.hash = `proyecto/${activeProject.slug}` }}>
              Explorar proyecto <ArrowUpRightIcon />
            </button>
            <div className="tech-tags" aria-label="Tecnologías principales">
              {activeProject.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          </div>
          <button className="carousel-arrow carousel-arrow-next" type="button" aria-label="Proyecto siguiente" onClick={showNextProject}>
            <ArrowRightIcon />
          </button>
        </article>
        <div className="carousel-footer">
          <div className="carousel-progress" aria-hidden="true">
            {projects.map((project, index) => <span className={index === activeIndex ? 'is-active' : ''} key={project.number} />)}
          </div>
          <div className="carousel-navigation">
            <span className="carousel-count">0{activeIndex + 1} <i>/</i> 0{projects.length}</span>
            <div className="carousel-dots" role="group" aria-label="Seleccionar proyecto">
              {projects.map((project, index) => (
                <button
                  type="button"
                  className={index === activeIndex ? 'carousel-dot is-active' : 'carousel-dot'}
                  key={project.number}
                  aria-label={`Mostrar proyecto ${index + 1}: ${project.name}`}
                  aria-current={index === activeIndex ? 'step' : undefined}
                  onClick={() => onSelectProject(index, index > activeIndex ? 'next' : 'previous')}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TechnologySection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [slideDirection, setSlideDirection] = useState<SlideDirection>('next')
  const activeTechnology = technologyGroups[activeIndex]

  const selectTechnology = (index: number, direction: SlideDirection) => {
    const nextIndex = (index + technologyGroups.length) % technologyGroups.length
    if (nextIndex === activeIndex) return
    setSlideDirection(direction)
    setActiveIndex(nextIndex)
  }

  return (
    <section className="technology-section" id="tecnologias">
      <div className="section-shell technology-inner">
        <div className="technology-intro">
          <div className="eyebrow"><span className="eyebrow-number">02</span> HERRAMIENTAS</div>
          <h2>La tecnología<br />detrás de las ideas<span className="heading-period">.</span></h2>
          <p>Herramientas que he aplicado en distintos proyectos para construir, conectar y poner en marcha soluciones.</p>
        </div>
        <div className="technology-showcase" role="region" aria-label="Carrusel de tecnologías">
          <article className={`technology-card technology-slide-${slideDirection}`} key={activeTechnology.name} aria-live="polite" aria-label={`${activeTechnology.name}, categoría ${activeIndex + 1} de ${technologyGroups.length}`}>
            <div className="technology-card-meta">
              <span>TECNOLOGÍAS / {String(activeIndex + 1).padStart(2, '0')}</span>
              <span>{String(technologyGroups.length).padStart(2, '0')} CATEGORÍAS</span>
            </div>
            <div className="technology-card-heading">
              <span className="technology-card-index" aria-hidden="true">{String(activeIndex + 1).padStart(2, '0')}</span>
              <div>
                <span className="technology-card-label">ÁREA DE DESARROLLO</span>
                <h3>{activeTechnology.name}<i>.</i></h3>
              </div>
            </div>
            <div className="technology-card-progress" aria-hidden="true">
              <span style={{ width: `${((activeIndex + 1) / technologyGroups.length) * 100}%` }} />
            </div>
            <div className="tech-tags" aria-label={`Tecnologías de ${activeTechnology.name}`}>
              {activeTechnology.items.map((item) => <span key={item}>{item}</span>)}
            </div>
            <div className="technology-card-foot">
              <span>STACK DISPONIBLE</span>
              <span>{String(activeTechnology.items.length).padStart(2, '0')} HERRAMIENTAS</span>
            </div>
          </article>
          <div className="technology-carousel-controls">
            <span className="technology-carousel-count" aria-hidden="true">{String(activeIndex + 1).padStart(2, '0')} <i>/</i> {String(technologyGroups.length).padStart(2, '0')}</span>
            <div className="technology-carousel-dots" role="group" aria-label="Seleccionar categoría tecnológica">
              {technologyGroups.map((group, index) => (
                <button
                  type="button"
                  className={index === activeIndex ? 'technology-carousel-dot is-active' : 'technology-carousel-dot'}
                  key={group.name}
                  aria-label={`Mostrar categoría ${index + 1}: ${group.name}`}
                  aria-current={index === activeIndex ? 'step' : undefined}
                  onClick={() => selectTechnology(index, index > activeIndex ? 'next' : 'previous')}
                />
              ))}
            </div>
            <div className="technology-carousel-arrows">
              <button className="technology-carousel-arrow" type="button" aria-label="Categoría anterior" onClick={() => selectTechnology(activeIndex - 1, 'previous')}>
                <ArrowLeftIcon />
              </button>
              <button className="technology-carousel-arrow" type="button" aria-label="Categoría siguiente" onClick={() => selectTechnology(activeIndex + 1, 'next')}>
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CertificatesSection({ onSelectCertificate }: { onSelectCertificate: (certificate: Certificate) => void }) {
  return (
    <section className="certificates-section section-shell" id="certificados">
      <div className="section-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-number">03</span> FORMACIÓN</div>
          <h2>Certificados y cursos<span className="heading-period">.</span></h2>
        </div>
        <p>Formación en inteligencia artificial, bases de datos, computación en la nube y GitHub.</p>
      </div>
      <div className="certificates-grid">
        {certificates.map((certificate) => (
          <article className="certificate-card" key={certificate.title}>
            <h3>{certificate.title}</h3>
            <button
              className={`certificate-preview-button ${certificate.isLandscape ? 'is-landscape' : ''}`}
              type="button"
              aria-label={`Ver certificado completo: ${certificate.title}`}
              onClick={() => onSelectCertificate(certificate)}
            >
              <img src={certificate.image} alt="" loading="lazy" />
              <span className="certificate-preview-cue">Ampliar certificado <ArrowUpRightIcon /></span>
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="about-section section-shell" id="sobre-mi">
      <div className="about-index">
        <div className="eyebrow"><span className="eyebrow-number">04</span> UN POCO SOBRE MÍ</div>
        <div className="about-monogram">S<span>P</span><i>.</i></div>
        <span className="about-caption">CURIOSIDAD<br />EN MOVIMIENTO</span>
      </div>
      <div className="about-copy">
        <h2>Me interesa construir tecnología que sea útil, clara y pensada para las personas.</h2>
        <p>
          He participado en proyectos académicos y colaborativos que van desde
          plataformas institucionales hasta sistemas móviles y arquitecturas
          distribuidas. Ademas he participado en Hackathones en los cuales he
          brindado soluciones viables como resultado. Disfruto entender el problema,
          convertirlo en una solución concreta y aprender durante el proceso.
        </p>
        <a className="text-link" href="https://github.com/SergioPorrasA" target="_blank" rel="noreferrer">
          Conoce mi trabajo en GitHub <ArrowUpRightIcon />
        </a>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="contact-section" id="contacto">
      <div className="section-shell contact-inner">
        <div className="eyebrow"><span className="eyebrow-dot" /> ¿TIENES UN PROYECTO EN MENTE?</div>
        <h2>Hagamos algo<br /><span>que importe.</span></h2>
        <div className="contact-actions">
          <a className="button button-purple" href="https://github.com/SergioPorrasA" target="_blank" rel="noreferrer">
            Ver GitHub <ArrowUpRightIcon />
          </a>
          <a
            className="button button-light"
            href={cvDownloadUrl}
            download="CV_Porras_Avendaño_Sergio_Ezequiel.pdf"
          >
            Descargar CV <ArrowDownIcon />
          </a>
        </div>
        <a className="contact-email" href="mailto:sergioporrasavendano@gmail.com">
          Contáctame: sergioporrasavendano@gmail.com
        </a>
        <div className="contact-decoration">SP<span>.</span></div>
      </div>
    </section>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProjectIndex, setActiveProjectIndex] = useState(0)
  const [slideDirection, setSlideDirection] = useState<SlideDirection>('next')
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null)
  const certificateDialogRef = useRef<HTMLDialogElement>(null)
  const [selectedProject, setSelectedProject] = useState<Project | null>(() => {
    const slug = window.location.hash.match(/^#proyecto\/(.+)$/)?.[1]
    return projects.find((project) => project.slug === slug) ?? null
  })

  const closeMenu = () => setMenuOpen(false)
  const selectProject = (index: number, direction: SlideDirection) => {
    const nextIndex = (index + projects.length) % projects.length
    if (nextIndex === activeProjectIndex) return
    setSlideDirection(direction)
    setIsTransitioning(true)
    setActiveProjectIndex(nextIndex)
  }

  useEffect(() => {
    const updateRoute = () => {
      const slug = window.location.hash.match(/^#proyecto\/(.+)$/)?.[1]
      const project = projects.find((item) => item.slug === slug) ?? null
      setSelectedProject(project)
      document.title = project
        ? `${project.name} — Sergio Ezequiel Porras Avendaño`
        : 'Sergio Ezequiel Porras Avendaño — Portafolio de desarrollo'
      if (project) {
        window.scrollTo(0, 0)
      } else if (window.location.hash.startsWith('#')) {
        const anchorId = window.location.hash.slice(1)
        window.requestAnimationFrame(() => document.getElementById(anchorId)?.scrollIntoView())
      }
    }

    window.addEventListener('hashchange', updateRoute)
    updateRoute()
    return () => window.removeEventListener('hashchange', updateRoute)
  }, [])

  useEffect(() => {
    const dialog = certificateDialogRef.current
    if (!dialog) return
    if (selectedCertificate) {
      if (!dialog.open) dialog.showModal()
      const closeOnEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          dialog.close()
        }
      }
      document.addEventListener('keydown', closeOnEscape)
      return () => document.removeEventListener('keydown', closeOnEscape)
    }
    if (dialog.open) dialog.close()
  }, [selectedCertificate])

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Sergio Ezequiel Porras Avendaño, inicio">
          <span>Sergio Ezequiel Porras Avendaño<span className="brand-period">.</span></span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navegación principal">
          <a href="#proyectos" onClick={closeMenu}>Proyectos</a>
          <a href="#tecnologias" onClick={closeMenu}>Tecnologías</a>
          <a href="#certificados" onClick={closeMenu}>Certificados</a>
          <a href="#sobre-mi" onClick={closeMenu}>Sobre mí</a>
          <a className="nav-contact" href="#contacto" onClick={closeMenu}>Contacto <ArrowUpRightIcon /></a>
        </nav>
      </header>
      <main>
        {selectedProject ? (
          selectedProject.slug === ViralesPage.project.slug ? <ViralesPage />
            : selectedProject.slug === CasaBlancaPage.project.slug ? <CasaBlancaPage />
              : <GraduatesPage />
        ) : (
          <>
            <HeroSection />
            <AchievementSection onViewVirales={() => selectProject(0, activeProjectIndex > 0 ? 'previous' : 'next')} />
            <ProjectCarousel
              activeIndex={activeProjectIndex}
              direction={slideDirection}
              isTransitioning={isTransitioning}
              onAnimationEnd={() => setIsTransitioning(false)}
              onSelectProject={selectProject}
            />
            <TechnologySection />
            <CertificatesSection onSelectCertificate={setSelectedCertificate} />
            <AboutSection />
            <ContactSection />
          </>
        )}
      </main>
      <dialog
        className="certificate-dialog"
        ref={certificateDialogRef}
        aria-labelledby="certificate-dialog-title"
        onClose={() => setSelectedCertificate(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        {selectedCertificate && (
          <>
            <div className="certificate-dialog-header">
              <h2 id="certificate-dialog-title">{selectedCertificate.title}</h2>
              <button className="certificate-dialog-close" type="button" autoFocus aria-label="Cerrar certificado" onClick={() => certificateDialogRef.current?.close()}>
                <CloseIcon />
              </button>
            </div>
            <img className="certificate-dialog-image" src={selectedCertificate.image} alt={`Certificado completo: ${selectedCertificate.title}`} />
          </>
        )}
      </dialog>
      <footer className="site-footer section-shell">
        <a className="brand footer-brand" href="#inicio">
          <span>Sergio Ezequiel Porras Avendaño<span className="brand-period">.</span></span>
        </a>
        <span>Diseñado y desarrollado con intención · 2026</span>
        <a href="#inicio" className="back-top">Volver arriba ↑</a>
      </footer>
    </>
  )
}

export default App
