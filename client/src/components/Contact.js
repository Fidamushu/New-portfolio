import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

import {
    FaEnvelope, FaMapMarkerAlt, FaPhone,
    FaPaperPlane, FaGithub, FaLinkedin, FaInstagram,
    FaCheckCircle, FaExclamationCircle
} from 'react-icons/fa';
import './Contact.css';

// ── Backend API base URL ────────────────────────────────────────────────────
// Set REACT_APP_API_URL in Netlify (e.g. https://your-backend.onrender.com).
// Falls back to the local Express server during development.
const API_BASE_URL = (process.env.REACT_APP_API_URL || 'http://localhost:5000').replace(/\/+$/, '');
const API_URL = `${API_BASE_URL}/api/contact`;

// ── Contact info cards ──────────────────────────────────────────────────────
const contactInfo = [
    { icon: <FaEnvelope />, label: 'Email', value: 'fidamushu9@gmail.com', link: 'mailto:fidamushu9@gmail.com' },
    { icon: <FaMapMarkerAlt />, label: 'Location', value: 'India', link: null },
    { icon: <FaPhone />, label: 'Availability', value: 'Open to Work', link: null },
];

// ── Initial form state ──────────────────────────────────────────────────────
const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

function Contact() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    const [formData, setFormData] = useState(INITIAL_FORM);
    const [loading, setLoading] = useState(false);
    // status: { type: 'success' | 'error', message: string } | null
    const [status, setStatus] = useState(null);

    // ── Handlers ──────────────────────────────────────────────────────────
    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
        // Clear status when user starts typing again
        if (status) setStatus(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus(null);

        // ── Client-side validation ────────────────────────────────────────
        const { name, email, subject, message } = formData;
        if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
            setStatus({ type: 'error', message: '⚠️ Please fill in all fields before sending.' });
            return;
        }
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            setStatus({ type: 'error', message: '⚠️ Please enter a valid email address.' });
            return;
        }
        if (message.trim().length < 10) {
            setStatus({ type: 'error', message: '⚠️ Message must be at least 10 characters.' });
            return;
        }

        setLoading(true);

        try {
            // ── POST to backend using native fetch ────────────────────────
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setStatus({
                    type: 'success',
                    message: "\u2705 Message sent successfully! I'll get back to you soon. \uD83C\uDF38"
                });
                setFormData(INITIAL_FORM); // Clear form
            } else {
                const errMsg = data?.errors?.[0] || data?.message || 'Something went wrong.';
                setStatus({ type: 'error', message: `\u274C ${errMsg}` });
            }
        } catch (err) {
            // Network error — server not reachable
            setStatus({
                type: 'error',
                message: '\u274C Cannot reach the server. Make sure the backend is running on port 5000.'
            });
        } finally {
            setLoading(false);
        }
    };

    // ── Render ─────────────────────────────────────────────────────────────
    return (
        <section id="contact" className="section section-alt">
            <div className="container" ref={ref}>

                {/* Section Header */}
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-tag">Get In Touch</span>
                    <h2 className="section-title">Contact <span>Me</span></h2>
                    <p className="section-subtitle">Have a project in mind? Let's build something amazing together!</p>
                </motion.div>

                <div className="contact-layout">

                    {/* ── Left: Info ── */}
                    <motion.div
                        className="contact-info-side"
                        initial={{ opacity: 0, x: -50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                        <div className="contact-intro">
                            <h3>Let's work together! 🌸</h3>
                            <p>
                                I'm always open to discussing new projects, creative ideas,
                                or opportunities to be part of your vision. Drop me a message
                                and I'll get back to you as soon as possible!
                            </p>
                        </div>

                        <div className="contact-info-cards">
                            {contactInfo.map((info, i) => (
                                <motion.div
                                    key={i}
                                    className="info-card glass-card"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.3 + i * 0.1 }}
                                >
                                    <div className="info-icon">{info.icon}</div>
                                    <div>
                                        <span className="info-card-label">{info.label}</span>
                                        {info.link
                                            ? <a href={info.link} className="info-card-value link">{info.value}</a>
                                            : <span className="info-card-value">{info.value}</span>
                                        }
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="contact-socials">
                            <h4>Find me on:</h4>
                            <div className="contact-social-row">
                                <a href="https://github.com/fidafathima" target="_blank" rel="noopener noreferrer" className="contact-social-btn">
                                    <FaGithub /> GitHub
                                </a>
                                <a href="https://www.linkedin.com/in/fida-fathima-983a20298" target="_blank" rel="noopener noreferrer" className="contact-social-btn linkedin">
                                    <FaLinkedin /> LinkedIn
                                </a>
                                <a href="https://www.instagram.com/mushfii_123" target="_blank" rel="noopener noreferrer" className="contact-social-btn instagram">
                                    <FaInstagram /> Instagram
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* ── Right: Form ── */}
                    <motion.div
                        className="contact-form-side"
                        initial={{ opacity: 0, x: 50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                        <form className="contact-form glass-card" onSubmit={handleSubmit} noValidate>
                            <h3 className="form-title">Send a Message 💌</h3>

                            {/* Name + Email row */}
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name">Your Name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Fida Fathima"
                                        required
                                        disabled={loading}
                                        className="form-input"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="fidamushu9@gmail.com"
                                        required
                                        disabled={loading}
                                        className="form-input"
                                    />
                                </div>
                            </div>

                            {/* Subject */}
                            <div className="form-group">
                                <label htmlFor="subject">Subject</label>
                                <input
                                    id="subject"
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Project Collaboration"
                                    required
                                    disabled={loading}
                                    className="form-input"
                                />
                            </div>

                            {/* Message */}
                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Hi Fida! I'd love to discuss a project with you..."
                                    required
                                    rows={5}
                                    disabled={loading}
                                    className="form-input form-textarea"
                                />
                            </div>

                            {/* Status Toast */}
                            <AnimatePresence>
                                {status && (
                                    <motion.div
                                        className={`form-status ${status.type}`}
                                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        {status.type === 'success'
                                            ? <FaCheckCircle style={{ marginRight: 8 }} />
                                            : <FaExclamationCircle style={{ marginRight: 8 }} />
                                        }
                                        {status.message}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Submit button */}
                            <motion.button
                                type="submit"
                                className="submit-btn"
                                disabled={loading}
                                whileHover={!loading ? { scale: 1.02 } : {}}
                                whileTap={!loading ? { scale: 0.98 } : {}}
                            >
                                {loading ? (
                                    <span className="loading-dots">
                                        <span /><span /><span />
                                    </span>
                                ) : (
                                    <><FaPaperPlane /> Send Message</>
                                )}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
