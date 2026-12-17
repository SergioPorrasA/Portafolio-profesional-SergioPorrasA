import deliveryBranchesImage from '../../sistema-delivery/sistema delivery-sucursales.png'
import deliveryHomeImage from '../../sistema-delivery/sistema delivery-principal.png'
import deliveryMenuImage from '../../sistema-delivery/sistema delivery-menu.png'
import { useState } from 'react'

const casaBlancaProject = {
  number: '02',
  name: 'Sistema Delivery para restaurante Casa Blanca',
  category: 'RESTAURANTE · SISTEMA DE PEDIDOS',
  description:
    'Sistema de pedidos a domicilio desarrollado para el restaurante Casa Blanca. Permite explorar el menú, consultar sucursales y coordinar pedidos para clientes y personal administrador.',
  technologies: ['Node.js', 'Express', 'React + Vite', 'MongoDB', 'Socket.IO'],
  className: 'delivery',
  slug: 'sistema-delivery-casa-blanca',
  repository: 'https://github.com/JesusMendoz4x/sistema-delivery',
  carouselImage: deliveryHomeImage,
  gallery: [
    {
      src: deliveryHomeImage,
      alt: 'Página de inicio del sistema de pedidos del restaurante Casa Blanca, con identidad del restaurante y acceso al menú.',
      caption: 'Página principal del sistema de pedidos en línea del restaurante Casa Blanca.',
    },
    {
      src: deliveryMenuImage,
      alt: 'Menú del restaurante Casa Blanca con platillos, precios y controles para agregarlos al carrito.',
      caption: 'Menú digital para explorar platillos, consultar precios y agregarlos al carrito.',
    },
    {
      src: deliveryBranchesImage,
      alt: 'Sección de sucursales del restaurante Casa Blanca con ubicación, horario y detalles de una sucursal.',
      caption: 'Información de sucursales del restaurante, con dirección, horario y referencias de ubicación.',
    },
  ],
  overview:
    'Sistema de pedidos a domicilio desarrollado para el restaurante Casa Blanca. Reúne en una experiencia web el menú, la selección de sucursal y la gestión de pedidos para clientes y personal administrador.',
  features: [
    'Selección de sucursal cercana a partir de la ubicación y consulta de disponibilidad de productos.',
    'Creación y seguimiento del ciclo de vida de pedidos, con actualizaciones en tiempo real.',
    'Control de productos e inventario por sucursal, incluyendo carga y visualización de imágenes.',
    'Gestión de sucursales y disponibilidad de repartidores.',
    'Panel administrativo, autenticación JWT y permisos según el rol.',
  ],
  architecture:
    'Arquitectura de microservicios Node.js y Express detrás de un API Gateway. Los servicios gestionan usuarios, inventario, sucursales, pedidos, repartidores y enrutamiento; cada servicio mantiene sus datos en MongoDB. Socket.IO comunica cambios en tiempo real y Docker Compose permite levantar el ecosistema.',
  fullStack: ['Node.js', 'Express', 'React 19', 'Vite', 'MongoDB', 'Socket.IO', 'Docker Compose', 'JWT', 'Nginx'],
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

function CasaBlancaPage() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = casaBlancaProject.gallery[activeIndex]
  const changeImage = (index: number) => {
    setActiveIndex((index + casaBlancaProject.gallery.length) % casaBlancaProject.gallery.length)
  }

  return (
    <section className={`project-detail-page section-shell ${casaBlancaProject.className}`}>
      <a className="detail-back-link" href="#proyectos"><ArrowIcon direction="left" /> Volver a proyectos</a>
      <div className="detail-heading">
        <div className="eyebrow"><span className="eyebrow-number">PROYECTO {casaBlancaProject.number}</span> {casaBlancaProject.category}</div>
        <h1>{casaBlancaProject.name}<span>.</span></h1>
        <p>{casaBlancaProject.overview}</p>
      </div>
      <section className="project-gallery" aria-label={`Galería de ${casaBlancaProject.name}`}>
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
          <span className="project-gallery-count">{String(activeIndex + 1).padStart(2, '0')} <i>/</i> {String(casaBlancaProject.gallery.length).padStart(2, '0')}</span>
          <div className="project-gallery-dots" role="group" aria-label="Seleccionar imagen de la galería">
            {casaBlancaProject.gallery.map((image, index) => (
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
          <ul>{casaBlancaProject.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </section>
        <section className="detail-architecture">
          <div className="eyebrow"><span className="eyebrow-number">02</span> ARQUITECTURA</div>
          <h2>Cómo está construido</h2>
          <p>{casaBlancaProject.architecture}</p>
          <div className="detail-stack">
            <div className="eyebrow"><span className="eyebrow-number">03</span> STACK TECNOLÓGICO</div>
            <div className="tech-tags">{casaBlancaProject.fullStack.map((technology) => <span key={technology}>{technology}</span>)}</div>
          </div>
        </section>
      </div>
    </section>
  )
}

const CasaBlancaPageWithProject = Object.assign(CasaBlancaPage, { project: casaBlancaProject })
export default CasaBlancaPageWithProject
