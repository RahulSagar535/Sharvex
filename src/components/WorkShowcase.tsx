import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import type { Variants } from 'framer-motion';
import './WorkShowcase.css';

type Project = {
  id: number;
  title: string;
  category: string;
  year: string;
  tags: string[];
  image: string;
  link?: string;
};

const SHOWCASE_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'NOVA AI',
    category: 'AI Automation',
    year: '2026',
    tags: ['React', 'OpenAI', 'Python'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1400&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'VELORA',
    category: 'Portfolio Website',
    year: '2025',
    tags: ['Next.js', 'WebGL', 'GSAP'],
    image: 'https://cdn.sanity.io/images/hd48dqf3/production/0f9fc305b110aec65a1727fbe52a9f3ea514d431-2520x1680.png',
    link: 'https://project1-mu-dusky.vercel.app/',
  },
  {
    id: 3,
    title: 'FLOWPAY',
    category: 'SaaS Platform',
    year: '2025',
    tags: ['React', 'Node', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1400&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'ATHLIX',
    category: 'E-commerce',
    year: '2024',
    tags: ['Shopify', 'Hydrogen', 'Remix'],
    image: 'https://images.unsplash.com/photo-1558369178-64560ea51229?q=80&w=1400&auto=format&fit=crop',
  },
  {
    id: 5,
    title: 'AETHER',
    category: 'Brand Identity',
    year: '2024',
    tags: ['Figma', 'React', 'Framer'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1400&auto=format&fit=crop',
  },
  {
    id: 6,
    title: 'SYNQ',
    category: 'Dashboard UI',
    year: '2024',
    tags: ['Vue', 'Supabase'],
    image: 'https://images.unsplash.com/photo-1554774853-719586f82d77?q=80&w=1400&auto=format&fit=crop',
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.1 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 52 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
  },
};

interface ProjectCardProps {
  project: typeof SHOWCASE_PROJECTS[0];
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  // Stagger offset: middle column slightly lower on desktop
  const editorialOffset = index % 3 === 1 ? 32 : 0;

  return (
    <motion.div
      variants={cardVariants}
      className={`showcase-card ${hovered ? 'is-hovered' : ''}`}
      style={{ marginTop: editorialOffset, cursor: project.link ? 'pointer' : 'default' }}
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      onClick={() => {
        if (project.link) {
          window.open(project.link, '_blank', 'noopener,noreferrer');
        }
      }}
    >
      {/* Ambient glow */}
      {hovered && (
        <div
          className="showcase-card-glow"
          style={{
            background: `radial-gradient(260px circle at ${mousePos.x}% ${mousePos.y}%, rgba(0,0,0,0.07), transparent 70%)`,
          }}
        />
      )}

      {/* Image block */}
      <div className="showcase-image-wrap">
        <img
          src={project.image}
          alt={project.title}
          className="showcase-image"
          loading="lazy"
          draggable={false}
        />

        {/* Dark overlay */}
        <div className="showcase-overlay" />

        {/* Glass shine sweep */}
        <div className="showcase-shine" />

        {/* Bottom gradient meta */}
        <div className="showcase-image-footer">
          <span className="showcase-number">
            {String(project.id).padStart(2, '0')}
          </span>
          <span className="showcase-view-cta">
            View Project
            <svg className="showcase-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>
      </div>

      {/* Meta below image */}
      <div className="showcase-meta">
        <div className="showcase-meta-top">
          <h3 className="showcase-title">{project.title}</h3>
          <span className="showcase-year">{project.year}</span>
        </div>
        <div className="showcase-meta-bottom">
          <span className="showcase-category">{project.category}</span>
          <div className="showcase-tags">
            {project.tags.map(tag => (
              <span key={tag} className="showcase-tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const WorkShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-10%' });

  return (
    <section className="showcase-section" ref={sectionRef} id="work-portfolio">
      {/* Dot grid texture */}
      <div className="showcase-dot-grid" aria-hidden="true" />

      <div className="showcase-container">
        {/* Section header */}
        <div className="showcase-header">
          <motion.p
            className="showcase-eyebrow"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            Selected Work · 2024–2026
          </motion.p>
          <motion.h2
            className="showcase-heading"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            Recent Projects.
          </motion.h2>
        </div>

        {/* Grid */}
        <motion.div
          className="showcase-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {SHOWCASE_PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WorkShowcase;
