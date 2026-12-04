import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa';
import './Navbar.css';

const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
];

function Navbar({ darkMode, setDarkMode }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [active, setActive] = useState('hero');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
            const sections = navLinks.map(l => document.getElementById(l.id));
            const scrollPos = window.scrollY + 100;
            sections.forEach(sec => {
                if (sec && sec.offsetTop <= scrollPos && sec.offsetTop + sec.offsetHeight > scrollPos) {
                    setActive(sec.id);
                }
            });
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setMenuOpen(false);
    };

    return (
        <>
            <motion.nav
                className={`navbar ${scrolled ? 'scrolled' : ''}`}
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
            >
                <div className="nav-container">
                    <motion.div
                        className="nav-logo"
                        whileHover={{ scale: 1.05 }}
                        onClick={() => scrollTo('hero')}
                    >
                        <span className="logo-ff">FF</span>
                        <span className="logo-text">Fida Fathima</span>
                    </motion.div>

                    <ul className="nav-links desktop">
                        {navLinks.map(link => (
                            <li key={link.id}>
                                <button
                                    className={`nav-link ${active === link.id ? 'active' : ''}`}
                                    onClick={() => scrollTo(link.id)}
                                >
                                    {link.label}
                                    {active === link.id && (
                                        <motion.span className="nav-underline" layoutId="underline" />
                                    )}
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className="nav-right">
                        {/* Dark Mode Toggle */}
                        <motion.button
                            className="dark-mode-toggle"
                            onClick={() => setDarkMode(!darkMode)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            aria-label="Toggle dark mode"
                            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                        >
                            <AnimatePresence mode="wait">
                                {darkMode ? (
                                    <motion.span
                                        key="sun"
                                        initial={{ rotate: -90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: 90, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <FaSun />
                                    </motion.span>
                                ) : (
                                    <motion.span
                                        key="moon"
                                        initial={{ rotate: 90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: -90, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <FaMoon />
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </motion.button>

                        <motion.button
                            className="hire-btn"
                            onClick={() => scrollTo('contact')}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Hire Me ✨
                        </motion.button>

                        <button
                            className="hamburger"
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle menu"
                        >
                            {menuOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        className="mobile-menu"
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    >
                        <div className="mobile-menu-header">
                            <span className="logo-ff">FF</span>
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                <button
                                    className="dark-mode-toggle"
                                    onClick={() => setDarkMode(!darkMode)}
                                    aria-label="Toggle dark mode"
                                >
                                    {darkMode ? <FaSun /> : <FaMoon />}
                                </button>
                                <button onClick={() => setMenuOpen(false)} className="close-btn">
                                    <FaTimes />
                                </button>
                            </div>
                        </div>
                        <ul className="mobile-links">
                            {navLinks.map((link, i) => (
                                <motion.li
                                    key={link.id}
                                    initial={{ opacity: 0, x: 30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.07 }}
                                >
                                    <button
                                        className={`mobile-link ${active === link.id ? 'active' : ''}`}
                                        onClick={() => scrollTo(link.id)}
                                    >
                                        {link.label}
                                    </button>
                                </motion.li>
                            ))}
                        </ul>
                        <motion.button
                            className="mobile-hire-btn"
                            onClick={() => scrollTo('contact')}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            Hire Me ✨
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>

            {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)} />}
        </>
    );
}

export default Navbar; 
