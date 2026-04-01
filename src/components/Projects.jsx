import React, { useState } from 'react';
import './Projects.css';

const projects = [
  {
    title: 'Enovabest.com',
    category: 'E-Commerce Platform',
    desc: 'Plataforma e-commerce a gran escala con pasarelas de pagos online integradas y una API propia y robusta construida a medida para gestión de inventarios y logística.',
    tech: ['Astro', 'Svelte', 'Payphone', 'Custom API'],
    id: 'enovabest',
    url: 'https://enovabest.com',
    images: [
      '/enovabest/enovabest.png', 
      '/enovabest/vista_search_products.png', 
      '/enovabest/favoritos.png', 
      '/enovabest/carrito.png', 
      '/enovabest/pagar_metodos.webp', 
      '/enovabest/whatsapp_pedidos.webp'
    ]
  },
  {
    title: 'SchedSync',
    category: 'Desarrollo Móvil',
    desc: 'Aplicación nativa para estudiantes universitarios. Permite visualizar el horario escolar, recibir notificaciones de clases en tiempo real, monitorear espacios disponibles y reportar objetos desaparecidos.',
    tech: ['React Native', 'Firebase', 'Realtime DB'],
    id: 'espe',
    url: '#',
    images: [
      '/schedsync/home.png',
      '/schedsync/horario_schedsync.png',
      '/schedsync/report_formulario.png',
      '/schedsync/whatsa_reporte.png'
    ]
  },
  {
    title: 'PanelCounts',
    category: 'SaaS & Automatización',
    desc: 'Sistema de administración integral de distribución de pantallas (Netflix, Prime Video, Flujo TV, etc.). Integra un Dashboard en tiempo real con estadísticas de clientes activos, bot conversacional para atención automática y recordatorios automatizados vía WhatsApp.',
    tech: ['Vue/React', 'WhatsApp API', 'Dashboard'],
    id: 'panelcounts',
    url: '#',
    // Placeholders for panelcounts as requested
    images: ['', '', ''] 
  }
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);

  const openModal = (project) => {
    setSelectedProject(project);
    setActiveImage(project.images.find(img => img) || null);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    setActiveImage(null);
    setLightboxImage(null);
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  };

  return (
    <section id="projects" className="section">
      <h2 className="section-title">Trabajos Destacados</h2>
      <p className="section-subtitle">
        Proyectos reales construidos para solucionar problemas complejos con interfaces increíbles.
      </p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="glass-card project-card" onClick={() => openModal(project)}>
            <div className={`project-image-placeholder ${project.images[0] ? '' : 'bg-' + project.id}`}>
              {project.images[0] && (
                <div
                  className="project-image-bg"
                  style={{ backgroundImage: `url(${project.images[0]})` }}
                ></div>
              )}
              <span className="project-category">{project.category}</span>
            </div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>

              <div className="project-tech">
                {project.tech.map((tag, idx) => (
                  <span key={idx} className="tech-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content glass-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>&times;</button>

            <div className="modal-header">
              <h3 className="modal-title">{selectedProject.title}</h3>
              <div className="modal-tech-tags">
                {selectedProject.tech.map((tag, idx) => (
                  <span key={idx} className="tech-tag">{tag}</span>
                ))}
              </div>
            </div>

            <p className="modal-desc">{selectedProject.desc}</p>

            {/* Main preview image */}
            {activeImage && (
              <div className="modal-preview" onClick={() => setLightboxImage(activeImage)}>
                <img src={activeImage} alt={`${selectedProject.title} preview`} />
                <div className="modal-preview-zoom">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                </div>
              </div>
            )}

            {/* Thumbnail strip */}
            <div className="modal-thumbnails">
              {selectedProject.images.map((img, idx) => (
                <div
                  key={idx}
                  className={`thumbnail-item ${activeImage === img ? 'thumbnail-active' : ''}`}
                  onClick={() => img && setActiveImage(img)}
                >
                  {img ? (
                    <img src={img} alt={`${selectedProject.title} thumbnail ${idx + 1}`} loading="lazy" />
                  ) : (
                    <div className="gallery-placeholder">
                      <span>{idx + 1}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="modal-actions">
              {selectedProject.url !== '#' ? (
                <a href={selectedProject.url} target="_blank" rel="noreferrer" className="btn btn-primary">Ver Sitio Web</a>
              ) : (
                <button className="btn btn-outline" disabled>Sitio en Desarrollo</button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Lightbox fullscreen */}
      {lightboxImage && (
        <div className="lightbox-overlay" onClick={() => setLightboxImage(null)}>
          <button className="lightbox-close" onClick={() => setLightboxImage(null)}>&times;</button>
          <img src={lightboxImage} alt="Vista ampliada" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
};

export default Projects;
