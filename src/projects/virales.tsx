import viralesCluesImage from '../../virales/CLUES y rutas-app movil.jpg'
import viralesAlertsImage from '../../virales/Alertas-virales.png'
import viralesMobileAlertsImage from '../../virales/alertas-app movil.jpg'
import viralesMapImage from '../../virales/mapa epidemiologico.png'
import viralesSymptomsImage from '../../virales/sintomas-app movil.jpg'
import viralesDashboardImage from '../../virales/dashboard-virales.png'
import viralesPrincipalImage from '../../virales/virales-principal.png'
import { useState } from 'react'

const viralesProject = {
  number: '01',
  name: 'VIRALES Jalisco',
  category: 'SALUD PÚBLICA · ECOSISTEMA WEB Y MÓVIL',
  description:
    'Plataforma de vigilancia epidemiológica para consultar información, alertas y tendencias de COVID-19, influenza y dengue. La aplicación móvil acerca orientación ciudadana, registro de síntomas y búsqueda de unidades médicas.',
  technologies: ['Python', 'FastAPI', 'Flutter', 'Dart', 'WebSocket'],
  className: 'virales',
  slug: 'virales-jalisco',
  repository: 'https://github.com/Eduardo-Solano/Proevira-Jalisco',
  carouselImage: viralesPrincipalImage,
  gallery: [
    {
      src: viralesDashboardImage,
      alt: 'Panel web de panorama epidemiológico con resumen y gráfica de casos por enfermedad.',
      caption: 'Panorama epidemiológico con indicadores y evolución semanal de casos confirmados.',
    },
    {
      src: viralesMapImage,
      alt: 'Mapa epidemiológico municipal de la Región Centro de Jalisco.',
      caption: 'Mapa municipal con predicciones epidemiológicas, indicadores y detalle por municipio.',
    },
    {
      src: viralesAlertsImage,
      alt: 'Panel web para consultar y emitir alertas epidemiológicas.',
      caption: 'Administración de alertas epidemiológicas activas y emisión de nuevos avisos.',
    },
    {
      src: viralesMobileAlertsImage,
      alt: 'Aplicación móvil con alertas epidemiológicas e información de riesgo.',
      caption: 'Aplicación móvil para consultar alertas vigentes y recomendaciones por nivel de riesgo.',
    },
    {
      src: viralesSymptomsImage,
      alt: 'Aplicación móvil para registrar síntomas y consultar el seguimiento.',
      caption: 'Registro de síntomas desde el móvil, con recordatorios y orientación preventiva.',
    },
    {
      src: viralesCluesImage,
      alt: 'Aplicación móvil con unidades médicas cercanas y rutas en el mapa.',
      caption: 'Consulta de unidades médicas cercanas y visualización de rutas para llegar a ellas.',
    },
  ],
  overview:
    'Ecosistema web y móvil de vigilancia epidemiológica enfocado en COVID-19, influenza y dengue para la Región Centro de Jalisco. Reúne análisis de datos para personal institucional y funciones de consulta y orientación para la ciudadanía.',
  features: [
    'Consulta de tendencias, alertas y predicciones epidemiológicas por municipio y enfermedad.',
    'Importación y validación de datos epidemiológicos mediante archivos CSV en el componente web.',
    'Aplicación móvil para consultar alertas, registrar síntomas y encontrar unidades médicas del catálogo CLUES.',
    'Registro local de síntomas y sincronización posterior cuando vuelve la conexión.',
    'Visualización de factores que influyen en las predicciones mediante SHAP.',
  ],
  architecture:
    'Backend de servicios web con FastAPI, una aplicación móvil en Flutter y Dart, comunicación REST para las consultas y WebSocket para las alertas en tiempo real. La aplicación móvil utiliza SQLite para guardar registros localmente.',
  fullStack: ['Python', 'FastAPI', 'REST', 'WebSocket', 'Flutter', 'Dart', 'SQLite', 'SHAP'],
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

function ViralesPage() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = viralesProject.gallery[activeIndex]
  const changeImage = (index: number) => {
    setActiveIndex((index + viralesProject.gallery.length) % viralesProject.gallery.length)
  }

  return (
    <section className={`project-detail-page section-shell ${viralesProject.className}`}>
      <a className="detail-back-link" href="#proyectos"><ArrowIcon direction="left" /> Volver a proyectos</a>
      <div className="detail-heading">
        <div className="eyebrow"><span className="eyebrow-number">PROYECTO {viralesProject.number}</span> {viralesProject.category}</div>
        <h1>{viralesProject.name}<span>.</span></h1>
        <p>{viralesProject.overview}</p>
      </div>
      <section className="project-gallery" aria-label={`Galería de ${viralesProject.name}`}>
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
          <span className="project-gallery-count">{String(activeIndex + 1).padStart(2, '0')} <i>/</i> {String(viralesProject.gallery.length).padStart(2, '0')}</span>
          <div className="project-gallery-dots" role="group" aria-label="Seleccionar imagen de la galería">
            {viralesProject.gallery.map((image, index) => (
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
          <ul>{viralesProject.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </section>
        <section className="detail-architecture">
          <div className="eyebrow"><span className="eyebrow-number">02</span> ARQUITECTURA</div>
          <h2>Cómo está construido</h2>
          <p>{viralesProject.architecture}</p>
          <div className="detail-stack">
            <div className="eyebrow"><span className="eyebrow-number">03</span> STACK TECNOLÓGICO</div>
            <div className="tech-tags">{viralesProject.fullStack.map((technology) => <span key={technology}>{technology}</span>)}</div>
          </div>
        </section>
      </div>
    </section>
  )
}

const ViralesPageWithProject = Object.assign(ViralesPage, { project: viralesProject })
export default ViralesPageWithProject
