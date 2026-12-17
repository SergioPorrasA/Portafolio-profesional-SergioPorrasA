import graduatesVacanciesImage from '../../gestion-egresados/egresados-ver vacantes movil.png'
import graduatesPostsImage from '../../gestion-egresados/Egresados-públicaciones.png'
import graduatesManagementImage from '../../gestion-egresados/Egresados-gestion.png'
import { useState } from 'react'

const graduatesProject = {
  number: '03',
  name: 'Sistema de gestión de egresados',
  category: 'EDUCACIÓN · PLATAFORMA WEB',
  description:
    'Centraliza el seguimiento de perfiles profesionales: actualización de información por parte del egresado, revisión institucional y reportes de empleabilidad. Cuenta con portal web y una aplicación móvil complementaria.',
  technologies: ['Java EE', 'JSF / PrimeFaces', 'MySQL', 'Flutter'],
  className: 'graduates',
  slug: 'gestion-de-egresados',
  repository: 'https://github.com/JesusMendoz4x/dwea-sistema-egresados',
  carouselImage: graduatesManagementImage,
  gallery: [
    {
      src: graduatesManagementImage,
      alt: 'Panel administrativo de gestión de egresados con solicitudes y perfiles profesionales.',
      caption: 'Panel administrativo para revisar solicitudes de registro y gestionar perfiles de egresados.',
    },
    {
      src: graduatesPostsImage,
      alt: 'Panel de avisos y noticias del sistema de gestión de egresados.',
      caption: 'Módulo de comunicación para redactar y administrar avisos y noticias dirigidos a egresados.',
    },
    {
      src: graduatesVacanciesImage,
      alt: 'Aplicación móvil mostrando una vacante laboral disponible.',
      caption: 'Vista móvil de vacantes vigentes, con búsqueda y detalles de cada oportunidad laboral.',
    },
  ],
  overview:
    'Sistema institucional para mantener el vínculo entre la institución y sus egresados, organizar sus perfiles profesionales y consultar información de empleabilidad.',
  features: [
    'Portal para actualizar información personal, formación académica, experiencia, habilidades y enlaces profesionales.',
    'Flujo administrativo para revisar y validar perfiles de egresados.',
    'Reportes de empleabilidad con filtros por carrera y generación, exportables a PDF y Excel.',
    'Aplicación móvil complementaria para consultar y actualizar información del perfil.',
  ],
  architecture:
    'Aplicación web empresarial organizada con JSF y PrimeFaces para las vistas, CDI y EJB para la coordinación y lógica de negocio, y JPA para el acceso a MySQL. El sistema también cuenta con una aplicación móvil desarrollada en Flutter.',
  fullStack: ['Java EE', 'JSF', 'PrimeFaces', 'CDI', 'EJB', 'JPA', 'MySQL', 'Payara', 'Flutter', 'Dart'],
}

function ArrowIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      {direction === 'left'
        ? <path d="M16 10H4m5 5-5-5 5-5" />
        : <path d="M4 10h12m-5-5 5 5-5 5" />}
    </svg>
  )
}

function GraduatesPage() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = graduatesProject.gallery[activeIndex]
  const changeImage = (index: number) => {
    setActiveIndex((index + graduatesProject.gallery.length) % graduatesProject.gallery.length)
  }

  return (
    <section className={`project-detail-page section-shell ${graduatesProject.className}`}>
      <a className="detail-back-link" href="#proyectos"><ArrowIcon direction="left" /> Volver a proyectos</a>
      <div className="detail-heading">
        <div className="eyebrow"><span className="eyebrow-number">PROYECTO {graduatesProject.number}</span> {graduatesProject.category}</div>
        <h1>{graduatesProject.name}<span>.</span></h1>
        <p>{graduatesProject.overview}</p>
      </div>
      <section className="project-gallery" aria-label={`Galería de ${graduatesProject.name}`}>
        <div className="eyebrow"><span className="eyebrow-number">VISTAS DEL SISTEMA</span> GALERÍA DEL PROYECTO</div>
        <div className="project-gallery-frame">
          <button className="project-gallery-arrow" type="button" aria-label="Imagen anterior" onClick={() => changeImage(activeIndex - 1)}>
            <ArrowIcon direction="left" />
          </button>
          <figure className="project-gallery-figure" aria-live="polite">
            <img className="project-gallery-image" key={activeImage.src} src={activeImage.src} alt={activeImage.alt} />
            <figcaption>{activeImage.caption}</figcaption>
          </figure>
          <button className="project-gallery-arrow" type="button" aria-label="Imagen siguiente" onClick={() => changeImage(activeIndex + 1)}>
            <ArrowIcon direction="right" />
          </button>
        </div>
        <div className="project-gallery-navigation">
          <span className="project-gallery-count">{String(activeIndex + 1).padStart(2, '0')} <i>/</i> {String(graduatesProject.gallery.length).padStart(2, '0')}</span>
          <div className="project-gallery-dots" role="group" aria-label="Seleccionar imagen de la galería">
            {graduatesProject.gallery.map((image, index) => (
              <button
                className={index === activeIndex ? 'project-gallery-dot is-active' : 'project-gallery-dot'}
                key={image.src}
                type="button"
                aria-label={`Ver imagen ${index + 1}: ${image.caption}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </section>
      <div className="detail-content-grid">
        <section className="detail-features">
          <div className="eyebrow"><span className="eyebrow-number">01</span> FUNCIONALIDADES</div>
          <h2>Qué permite hacer</h2>
          <ul>{graduatesProject.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </section>
        <section className="detail-architecture">
          <div className="eyebrow"><span className="eyebrow-number">02</span> ARQUITECTURA</div>
          <h2>Cómo está construido</h2>
          <p>{graduatesProject.architecture}</p>
          <div className="detail-stack">
            <div className="eyebrow"><span className="eyebrow-number">03</span> STACK TECNOLÓGICO</div>
            <div className="tech-tags">{graduatesProject.fullStack.map((technology) => <span key={technology}>{technology}</span>)}</div>
          </div>
        </section>
      </div>
    </section>
  )
}

const GraduatesPageWithProject = Object.assign(GraduatesPage, { project: graduatesProject })
export default GraduatesPageWithProject
