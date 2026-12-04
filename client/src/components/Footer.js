import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaHeart, FaArrowUp } from 'react-icons/fa';
import './Footer.css';

const quickLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Services', id: 'services' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
];

const socials = [
    { icon: <FaGithub />, href: 'https://github.com/fidafathima', label: 'GitHub', color: '#927190ff' },
    { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/fida-fathima-983a20298?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', label: 'LinkedIn', color: '#0985c7ff' },
    { icon: <FaInstagram />, href: 'https://www.instagram.com/mushfii_123?', label: 'Instagram', color: '#ec0954ff' },
];

function Footer() {
    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <footer className="footer">
            {/* Wave top */}
            <div className="footer-wave">
                <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                    <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#1a1a2e" />
                </svg>
            </div>

            <div className="footer-content">
                <div className="container">
                    <div className="footer-grid">
                        {/* Brand */}
                        <div className="footer-brand">
                            <div className="footer-logo">
                                <span className="logo-ff-footer">FF</span>
                                <span className="footer-logo-text">Fida Fathima T</span>
                            </div>
                            <p className="footer-tagline">
                                Full Stack Developer crafting elegant digital experiences with passion,
                                precision, and a touch of pink. ✨
                            </p>
                            <div className="footer-socials">
                                {socials.map((s, i) => (
                                    <motion.a
                                        key={i}
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={s.label}
                                        className="footer-social"
                                        whileHover={{ y: -3, scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        style={{ '--hover-color': s.color }}
                                    >
                                        {s.icon}
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="footer-section">
                            <h4 className="footer-heading">Quick Links</h4>
                            <ul className="footer-links">
                                {quickLinks.map(link => (
                                    <li key={link.id}>
                                        <button className="footer-link" onClick={() => scrollTo(link.id)}>
                                            <span className="link-arrow">→</span> {link.label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className="footer-section">
                            <h4 className="footer-heading">Get In Touch</h4>
                            <div className="footer-contact-info">
                                <p>📧fidamushu9@gmailcom</p>
                                <p>📍 India</p>
                                <p>💼 Open to Work</p>
                                <p>⚡ Available for Freelance</p>
                            </div>
                        </div>

                        {/* Tech Stack */}
                        <div className="footer-section">
                            <h4 className="footer-heading">Tech Stack</h4>
                            <div className="footer-tech-badges">
                                {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'Tailwind'].map(tech => (
                                    <span key={tech} className="footer-tech-badge">{tech}</span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p className="copyright">
                            © {new Date().getFullYear()} <span>Fida Fathima T</span>. Crafted with{' '}
                            <FaHeart className="heart-icon" /> and lots of ☕
                        </p>
                        <button className="back-to-top" onClick={scrollTop} aria-label="Back to top">
                            <FaArrowUp />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
