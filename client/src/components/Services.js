import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

import frontendImg from '../assets/frontend.png';
import backendImg from '../assets/backend.png';
import fullstackImg from '../assets/fullstack.png';
import apiImg from '../assets/api.png';
import optimizationImg from '../assets/optimization.png';
import './Services.css';

const services = [
    {
        image: frontendImg,
        title: 'Frontend Development',
        emoji: '🎨',
        desc: 'Building stunning, responsive user interfaces with React.js, modern CSS, and smooth animations that captivate users.',
        tags: ['React.js', 'HTML5', 'CSS3', 'JavaScript'],
        color: '#FF69B4',
    },
    {
        
        image: backendImg,
        title: 'Backend Development',
        emoji: '⚙️',
        desc: 'Developing robust, scalable server-side applications with Node.js and Express.js for secure and high-performance APIs.',
        tags: ['Node.js', 'Express.js', 'REST APIs'],
        color: '#ff9ebd',
    },
    {
        image: fullstackImg,
        title: 'Full Stack Development',
        emoji: '🚀',
        desc: 'End-to-end web application development from database design to beautiful frontend interfaces and deployment.',
        tags: ['MERN Stack', 'MongoDB', 'React', 'Node.js'],
        color: '#FFB6C1',
    },
    {
        image: apiImg,
        title: 'API Development',
        emoji: '🔌',
        desc: 'Designing and building RESTful APIs with proper authentication, validation, and comprehensive documentation.',
        tags: ['REST API', 'JWT Auth', 'Postman'],
        color: '#FF69B4',
    },
    {
        image: optimizationImg,
        title: 'Website Optimization',
        emoji: '⚡',
        desc: 'Optimizing websites for maximum speed, performance, SEO rankings, and delivering seamless user experiences.',
        tags: ['Performance', 'SEO', 'Netlify', 'Deployment'],
        color: '#ff9ebd',
    },
];

const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.96 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            delay: i * 0.12,
            duration: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94]
        }
    })
};

function Services() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

    return (
        <section id="services" className="section section-alt">
            <div className="container" ref={ref}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-tag">What I Offer</span>
                    <h2 className="section-title">My <span>Services</span></h2>
                    <p className="section-subtitle">Delivering end-to-end web solutions tailored to your needs</p>
                </motion.div>

                <div className="services-grid">
                    {services.map((service, i) => (
                        <motion.div
                            key={i}
                            className="service-card glass-card"
                            variants={cardVariants}
                            initial="hidden"
                            animate={inView ? 'visible' : 'hidden'}
                            custom={i}
                            whileHover={{ y: -10, boxShadow: '0 20px 50px rgba(255,105,180,0.25)' }}
                        >
                            <div className="service-image-container">
                                <img src={service.image} alt={service.title} className="service-featured-image" />
                            </div>
                            <div className="service-card-body">
                                <span className="service-emoji">{service.emoji}</span>
                                <h3 className="service-title">{service.title}</h3>
                                <p className="service-desc">{service.desc}</p>
                                <div className="service-tags">
                                    {service.tags.map(tag => (
                                        <span key={tag} className="service-tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="service-hover-line" style={{ background: `linear-gradient(90deg, ${service.color}, transparent)` }} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Services;
