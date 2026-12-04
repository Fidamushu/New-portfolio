import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCode, FaPalette, FaLightbulb, FaHeart } from 'react-icons/fa';
import './About.css';

const highlights = [
    { icon: <FaCode />, title: 'Clean Code', desc: 'Writing maintainable, scalable code with best practices' },
    { icon: <FaPalette />, title: 'Creative Design', desc: 'Crafting beautiful UI/UX with modern aesthetics' },
    { icon: <FaLightbulb />, title: 'Problem Solver', desc: 'Turning complex challenges into elegant solutions' },
    { icon: <FaHeart />, title: 'Passionate', desc: 'Driven by love for technology and continuous learning' },
];

const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] } }
});

const slideLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const slideRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } }
};

function About() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section id="about" className="section section-alt">
            <div className="container" ref={ref}>
                <motion.div
                    className="section-header"
                    variants={fadeUp(0)}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <span className="section-tag">About Me</span>
                    <h2 className="section-title">Who I <span>Am</span></h2>
                    <p className="section-subtitle">A passionate developer turning ideas into digital reality</p>
                </motion.div>

                <div className="about-grid">
                    {/* Image Side */}
                    <motion.div
                        className="about-image-side"
                        variants={slideLeft}
                        initial="hidden"
                        animate={inView ? 'visible' : 'hidden'}
                    >
                        <div className="hero-img-container" style={{ margin: '0 auto' }}>
                            <div className="img-ring ring-1" />
                            <div className="img-ring ring-2" />
                            <div className="img-glow" />
                            <img src="/profile.png" alt="Fida Fathima T" className="hero-img" />
                        </div>
                        {/* Floating decorative badges */}
                        <motion.div
                            className="about-float-badge about-float-1"
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            💻 Let's Build Together
                        </motion.div>
                        <motion.div
                            className="about-float-badge about-float-2"
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                        >
                            🌸 Open to Work
                        </motion.div>
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        className="about-content-side"
                        variants={slideRight}
                        initial="hidden"
                        animate={inView ? 'visible' : 'hidden'}
                    >
                        <h3 className="about-title">
                            Full Stack Developer & <span>Digital Creator</span>
                        </h3>
                        <p className="about-text">
                            Hi! I'm <strong>Fida Fathima T</strong>, a passionate Full Stack Developer based in India,
                            dedicated to creating exceptional digital experiences. I specialize in building modern,
                            responsive web applications with clean code and elegant design.
                        </p>
                        <p className="about-text">
                            With expertise in <strong>React.js, Node.js, Express.js, and MongoDB</strong>,
                            I bring ideas to life from concept to deployment. I'm constantly learning and
                            embracing new technologies to deliver cutting-edge solutions that exceed expectations.
                        </p>
                        <p className="about-text">
                            When I'm not coding, I love exploring design trends, contributing to creative projects,
                            and helping brands build their digital presence. 🌺
                        </p>

                        <div className="about-info-grid">
                            {[
                                { label: 'Name', value: 'Fida Fathima T' },
                                { label: 'Role', value: 'Full Stack Developer' },
                                { label: 'Location', value: 'India' },
                                { label: 'Available', value: 'Open to Work ✅' },
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    className="about-info-item"
                                    variants={fadeUp(0.5 + i * 0.1)}
                                    initial="hidden"
                                    animate={inView ? 'visible' : 'hidden'}
                                    whileHover={{ x: 4 }}
                                >
                                    <span className="info-label">{item.label}:</span>
                                    <span className="info-value">{item.value}</span>
                                </motion.div>
                            ))}
                        </div>

                        <motion.a
                            href="#contact"
                            className="btn btn-primary"
                            whileHover={{ scale: 1.05, boxShadow: '0 12px 32px rgba(255,105,180,0.45)' }}
                            whileTap={{ scale: 0.95 }}
                            onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                        >
                            Let's Connect 🤝
                        </motion.a>
                    </motion.div>
                </div>

                {/* Highlights */}
                <div className="about-highlights">
                    {highlights.map((h, i) => (
                        <motion.div
                            key={i}
                            className="highlight-card glass-card"
                            variants={fadeUp(0.3 + i * 0.12)}
                            initial="hidden"
                            animate={inView ? 'visible' : 'hidden'}
                            whileHover={{ y: -8, scale: 1.02 }}
                        >
                            <motion.div
                                className="highlight-icon"
                                whileHover={{ rotate: [0, -10, 10, 0] }}
                                transition={{ duration: 0.4 }}
                            >
                                {h.icon}
                            </motion.div>
                            <h4 className="highlight-title">{h.title}</h4>
                            <p className="highlight-desc">{h.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default About;
