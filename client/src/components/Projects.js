import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';
import './Projects.css';

const projects = [
    {
        id: 1,
        title: 'E-Commerce Website',
        desc: 'A complete online shopping platform with product listings, cart, checkout, and order management. Built with modern design and smooth UX.',
        tech: ['React.js', 'CSS', 'JavaScript', 'HTML'],
        live: 'https://online-by-fida.netlify.app/',
        github: 'https://github.com/fidafathima',
        image: 'https://www.itm.co.za/Portals/67/eCommerce-Web-Design.jpg',
        color: '#FF69B4',
        bg: 'linear-gradient(135deg, #fff0f3, #ffe4ed)',
        category: 'Frontend',
    },
    {
        id: 2,
        title: 'Tasty Royal Hotel',
        desc: 'A premium hotel website with elegant design showcasing dining experiences, reservations, and menu options with beautiful visuals.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        live: 'https://tasteroyalbyfida.netlify.app/',
        github: 'https://github.com/fidafathima',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80',
        color: '#ff9ebd',
        bg: 'linear-gradient(135deg, #fff9fa, #fff0f3)',
        category: 'Frontend',
    },
    {
        id: 3,
        title: 'Dry Fruits Shop',
        desc: 'An elegant e-commerce shop for premium dry fruits with beautiful product cards, categories, and a seamless shopping experience.',
        tech: ['React.js', 'Tailwind', 'JavaScript'],
        live: 'https://dryfruitsby-fida.netlify.app/',
        github: 'https://github.com/fidafathima',
        image: 'https://tips.pk/wp-content/uploads/2015/11/dry-fruits.jpg',
        color: '#FFB6C1',
        bg: 'linear-gradient(135deg, #fff5f0, #fff0f3)',
        category: 'React',
    },
    {
        id: 4,
        title: 'Blossom Bakery',
        desc: 'A delightful bakery website with a warm, inviting design, menu displays, and an online ordering interface for fresh baked goods.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        live: 'https://blossom-bakery-by-fida.netlify.app/',
        github: 'https://github.com/fidafathima',
        image: 'https://tse2.mm.bing.net/th/id/OIP.HaVjKS_GMQq_ymqOkQ0CGgHaF4?r=0&pid=Api&P=0&h=180',
        color: '#FF69B4',
        bg: 'linear-gradient(135deg, #ffe4ed, #fff0f3)',
        category: 'Frontend',
    },
    {
        id: 5,
        title: 'Profile Page',
        desc: 'A stylish personal profile page with modern card design, skills showcase, and professional information layout with smooth animations.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        live: 'https://profile-by-fida.netlify.app/',
        github: 'https://github.com/fidafathima',
        image: 'https://www.theloverspoint.com/wp-content/uploads/2025/04/cute-hijab-girl-profile-pic-2-1.jpeg',
        color: '#ff9ebd',
        bg: 'linear-gradient(135deg, #fff0f3, #fff9fa)',
        category: 'Frontend',
    },
    {
        id: 6,
        title: 'Names of Allah',
        desc: 'An interactive quiz application with multiple categories, score tracking, timer functionality, and animated results display.',
        tech: ['JavaScript', 'HTML', 'CSS'],
        live: 'https://name-of-allah-by-fida.netlify.app/',
        github: 'https://github.com/fidafathima',
        image: 'https://m.media-amazon.com/images/I/91bgYQIXRDL.jpg',
        color: '#FFB6C1',
        bg: 'linear-gradient(135deg, #fff5f7, #fff0f3)',
        category: 'JavaScript',
    },
    
    {
        id: 7,
        title: 'Todo List App',
        desc: 'A feature-rich task management application with add, edit, delete, and filter capabilities. Clean UI with local storage persistence.',
        tech: ['JavaScript', 'HTML', 'CSS'],
        live: 'https://quiz-by-fida.netlify.app/',
        github: 'https://github.com/fidafathima',
        image: 'https://masterbundles.com/wp-content/uploads/2023/02/to-do-list-59.png',
        color: '#FF69B4',
        bg: 'linear-gradient(135deg, #fff0f3, #ffe4ed)',
        category: 'JavaScript',
    },
];

const categories = ['All', 'Frontend', 'React', 'JavaScript'];

function Projects() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });
    const [filter, setFilter] = useState('All');
    const [selected, setSelected] = useState(null);

    const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

    return (
        <section id="projects" className="section">
            <div className="container" ref={ref}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-tag">My Work</span>
                    <h2 className="section-title">Featured <span>Projects</span></h2>
                    <p className="section-subtitle">A collection of real-world projects I've built with passion</p>
                </motion.div>

                {/* Filter */}
                <motion.div
                    className="project-filters"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.2 }}
                >
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-btn ${filter === cat ? 'active' : ''}`}
                            onClick={() => setFilter(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                <div className="projects-grid">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((project, i) => (
                            <motion.div
                                key={project.id}
                                className="project-card glass-card"
                                layout
                                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(255,105,180,0.2)' }}
                            >
                                {/* Project preview area */}
                                <div className="project-preview" style={{ background: project.bg }}>
                                    <div className="project-preview-inner" style={{ width: '100%', height: '100%' }}>
                                        <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onClick={() => setSelected(project)} />
                                    </div>
                                    <div className="project-category-badge">{project.category}</div>
                                </div>

                                <div className="project-body">
                                    <h3 className="project-title">{project.title}</h3>
                                    <p className="project-desc">{project.desc}</p>
                                    <div className="project-tech">
                                        {project.tech.map(t => (
                                            <span key={t} className="tech-tag">{t}</span>
                                        ))}
                                    </div>
                                    <div className="project-actions">
                                        <motion.a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="project-btn btn-live"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <FaExternalLinkAlt /> Live Demo
                                        </motion.a>
                                        <motion.a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="project-btn btn-github"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <FaGithub /> GitHub
                                        </motion.a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Modal */}
                <AnimatePresence>
                    {selected && (
                        <motion.div
                            className="project-modal-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelected(null)}
                        >
                            <motion.div
                                className="project-modal"
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.8, opacity: 0 }}
                                onClick={e => e.stopPropagation()}
                            >
                                <button className="modal-close" onClick={() => setSelected(null)}><FaTimes /></button>
                                <div className="modal-preview" style={{ background: selected.bg, height: '240px', padding: 0 }}>
                                    <img src={selected.image} alt={selected.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div className="modal-body">
                                    <h2>{selected.title}</h2>
                                    <p>{selected.desc}</p>
                                    <div className="project-tech">{selected.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}</div>
                                    <div className="project-actions" style={{ marginTop: '20px' }}>
                                        <a href={selected.live} target="_blank" rel="noopener noreferrer" className="project-btn btn-live"><FaExternalLinkAlt /> Live Demo</a>
                                        <a href={selected.github} target="_blank" rel="noopener noreferrer" className="project-btn btn-github"><FaGithub /> GitHub</a>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}

export default Projects;
