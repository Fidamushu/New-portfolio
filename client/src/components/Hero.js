import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FaGithub, FaLinkedin, FaInstagram, FaDownload, FaArrowRight } from 'react-icons/fa';
import ResumeModal from './ResumeModal';
import './Hero.css';

const socialLinks = [
    { icon: <FaGithub />, href: 'https://github.com/fidafathima', label: 'GitHub' },
    { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/fida-fathima-983a20298?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', label: 'LinkedIn' },
    { icon: <FaInstagram />, href: 'https://www.instagram.com/mushfii_123?', label: 'Instagram' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

// Randomized sparkle particles
const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: `${10 + (i * 8) % 80}%`,
    top: `${10 + (i * 13) % 80}%`,
    dur: `${4 + (i % 4)}s`,
    delay: `${(i * 0.4) % 4}s`,
    size: `${3 + (i % 3)}px`,
}));

function Hero() {
    const [showResume, setShowResume] = useState(false);

    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToProjects = () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <section id="hero" className="hero-section">
                {/* Floating background shapes */}
                <div className="hero-bg">
                    <motion.div className="hero-blob blob-1" animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }} transition={{ duration: 8, repeat: Infinity }} />
                    <motion.div className="hero-blob blob-2" animate={{ y: [0, 20, 0], rotate: [0, -5, 5, 0] }} transition={{ duration: 10, repeat: Infinity, delay: 1 }} />
                    <motion.div className="hero-blob blob-3" animate={{ y: [0, -15, 0] }} transition={{ duration: 6, repeat: Infinity, delay: 2 }} />
                    <motion.div className="hero-blob blob-4" animate={{ x: [0, 15, 0], y: [0, -10, 0] }} transition={{ duration: 9, repeat: Infinity, delay: 1.5 }} />
                    <div className="hero-grid" />

                    {/* Sparkle particles */}
                    <div className="hero-particles">
                        {particles.map(p => (
                            <div
                                key={p.id}
                                className="particle"
                                style={{
                                    left: p.left,
                                    top: p.top,
                                    width: p.size,
                                    height: p.size,
                                    '--dur': p.dur,
                                    '--delay': p.delay,
                                }}
                            />
                        ))}
                    </div>
                </div>

                <div className="container hero-container">
                    {/* Left: Content */}
                    <motion.div
                        className="hero-content"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div className="hero-greeting" variants={itemVariants}>
                            <span className="greeting-dot" />
                            <span>Hello, I'm</span>
                        </motion.div>

                        <motion.h1 className="hero-name" variants={itemVariants}>
                            Fida Fathima T
                        </motion.h1>

                        <motion.div className="hero-role" variants={itemVariants}>
                            <span className="role-prefix">I'm a </span>
                            <TypeAnimation
                                sequence={[
                                    'Full Stack Developer', 2000,
                                    'React.js Developer', 2000,
                                    'Node.js Developer', 2000,
                                    'UI/UX Enthusiast', 2000,
                                    'Problem Solver', 2000,
                                ]}
                                wrapper="span"
                                speed={50}
                                repeat={Infinity}
                                className="typed-text"
                            />
                        </motion.div>

                        <motion.p className="hero-desc" variants={itemVariants}>
                            Passionate about crafting beautiful, scalable web experiences. I build modern
                            full-stack applications with clean code, elegant design, and seamless user experiences
                            that make a lasting impression. 🌸
                        </motion.p>

                        <motion.div className="hero-actions" variants={itemVariants}>
                            <motion.button
                                className="btn btn-primary hero-cta"
                                onClick={scrollToContact}
                                whileHover={{ scale: 1.05, boxShadow: '0 12px 32px rgba(255,105,180,0.5)' }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Hire Me <FaArrowRight />
                            </motion.button>
                            <motion.button
                                className="btn btn-outline hero-cta"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setShowResume(true)}
                            >
                                <FaDownload /> Download CV
                            </motion.button>
                        </motion.div>

                        <motion.div className="hero-socials" variants={itemVariants}>
                            <span className="social-label">Follow me:</span>
                            <div className="social-icons">
                                {socialLinks.map((s, i) => (
                                    <motion.a
                                        key={i}
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="social-icon"
                                        aria-label={s.label}
                                        whileHover={{ scale: 1.2, y: -3 }}
                                        whileTap={{ scale: 0.9 }}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.8 + i * 0.1 }}
                                    >
                                        {s.icon}
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right: Profile Image */}
                    <motion.div
                        className="hero-image-wrap"
                        initial={{ opacity: 0, scale: 0.8, x: 50 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                    >
                        <div className="hero-img-container">
                            <div className="img-ring ring-1" />
                            <div className="img-ring ring-2" />
                            <div className="img-ring ring-3" />
                            <div className="img-glow" />
                            <img
                                src="/profile.png"
                                alt="Fida Fathima T – Full Stack Developer"
                                className="hero-img"
                            />
                            {/* Floating badges */}
                            <motion.div className="badge badge-1" animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                                <span className="badge-icon">⚛️</span>
                                <span>React.js</span>
                            </motion.div>
                            <motion.div className="badge badge-2" animate={{ y: [0, 8, 0] }} transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}>
                                <span className="badge-icon">🌿</span>
                                <span>Node.js</span>
                            </motion.div>
                            <motion.div className="badge badge-3" animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, delay: 1 }}>
                                <span className="badge-icon">🍃</span>
                                <span>MongoDB</span>
                            </motion.div>
                        </div>

                        {/* Stats row */}
                        <motion.div
                            className="hero-stats"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1, duration: 0.6 }}
                        >
                            {[
                                { value: '15+', label: 'Projects' },
                                { value: '10+', label: 'Technologies' },
                            ].map((stat, i) => (
                                <div key={i} className="hero-stat">
                                    <span className="stat-value">{stat.value}</span>
                                    <span className="stat-label">{stat.label}</span>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    className="scroll-indicator"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    onClick={scrollToProjects}
                >
                    <div className="scroll-line" />
                    <span>Scroll Down</span>
                </motion.div>
            </section>

            {/* Resume Modal */}
            <AnimatePresence>
                {showResume && <ResumeModal onClose={() => setShowResume(false)} />}
            </AnimatePresence>
        </>
    );
}

export default Hero;
