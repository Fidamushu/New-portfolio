import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FaTimes, FaDownload, FaEnvelope, FaPhone, FaMapMarkerAlt,
    FaGithub, FaLinkedin, FaCode, FaServer, FaDatabase, FaTools,
    FaGraduationCap, FaCertificate, FaBriefcase, FaStar
} from 'react-icons/fa';
import './ResumeModal.css';

function ResumeModal({ onClose }) {
    // Prevent background scroll
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = ''; };
    }, []);

    const handleDownload = () => {
        // Generate a downloadable HTML resume
        const resumeContent = document.getElementById('resume-print-area').innerHTML;
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Fida Fathima T - Resume</title>
                <style>
                    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Outfit:wght@400;500;600;700&display=swap');
                    * { margin:0; padding:0; box-sizing:border-box; }
                    body { font-family: 'Outfit', sans-serif; background: white; color: #2D2D2D; }
                    ${getResumeStyles()}
                </style>
            </head>
            <body>
                <div class="resume-print-wrapper">${resumeContent}</div>
                <script>window.onload = function(){ window.print(); }<\/script>
            </body>
            </html>
        `);
        printWindow.document.close();
    };

    return (
        <AnimatePresence>
            <motion.div
                className="resume-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            >
                <motion.div
                    className="resume-modal"
                    initial={{ opacity: 0, scale: 0.85, y: 60 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.85, y: 60 }}
                    transition={{ type: 'spring', damping: 22, stiffness: 250 }}
                    onClick={e => e.stopPropagation()}
                >
                    {/* Modal Header */}
                    <div className="resume-modal-header">
                        <div className="resume-modal-title">
                            <FaStar className="resume-star-icon" />
                            <span>My Resume</span>
                        </div>
                        <div className="resume-modal-actions">
                            <motion.button
                                className="resume-download-btn"
                                onClick={handleDownload}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <FaDownload /> Download PDF
                            </motion.button>
                            <motion.button
                                className="resume-close-btn"
                                onClick={onClose}
                                whileHover={{ scale: 1.1, rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <FaTimes />
                            </motion.button>
                        </div>
                    </div>

                    {/* Scrollable Resume Content */}
                    <div className="resume-scroll-area">
                        <div id="resume-print-area" className="resume-paper">

                            {/* ── Header ── */}
                            <div className="res-header">
                                <div className="res-header-left">
                                    <div className="res-avatar">FF</div>
                                    <div>
                                        <h1 className="res-name">Fida Fathima T</h1>
                                        <p className="res-role">Full Stack Developer · MERN Stack</p>
                                    </div>
                                </div>
                                <div className="res-contacts">
                                    <a href="mailto:fidafathima@email.com" className="res-contact-item">
                                        <FaEnvelope /> fidafathima@email.com
                                    </a>
                                    <a href="tel:+91XXXXXXXXXX" className="res-contact-item">
                                        <FaPhone /> +91 XXXX XXX XXX
                                    </a>
                                    <span className="res-contact-item">
                                        <FaMapMarkerAlt /> India
                                    </span>
                                    <a href="https://github.com/fidafathima" className="res-contact-item" target="_blank" rel="noreferrer">
                                        <FaGithub /> github.com/fidafathima
                                    </a>
                                    <a href="https://www.linkedin.com/in/fida-fathima-983a20298" className="res-contact-item" target="_blank" rel="noreferrer">
                                        <FaLinkedin /> linkedin.com/in/fida-fathima
                                    </a>
                                </div>
                            </div>

                            {/* ── Summary ── */}
                            <div className="res-section">
                                <h2 className="res-section-title"><FaBriefcase /> Professional Summary</h2>
                                <p className="res-summary">
                                    Passionate Full Stack Developer with expertise in the MERN stack (MongoDB, Express.js, React.js, Node.js).
                                    Skilled at building scalable, responsive, and visually stunning web applications. Strong foundation in
                                    computer science principles, modern JavaScript (ES6+), and UI/UX design. Actively seeking opportunities to
                                    contribute to innovative projects and grow as a developer.
                                </p>
                            </div>

                            {/* ── Two Columns ── */}
                            <div className="res-two-col">
                                {/* Left Column */}
                                <div className="res-col-left">

                                    {/* Education */}
                                    <div className="res-section">
                                        <h2 className="res-section-title"><FaGraduationCap /> Education</h2>
                                        <div className="res-edu-item">
                                            <div className="res-edu-degree">Bachelor of Computer Applications (BCA)</div>
                                            <div className="res-edu-school">University College</div>
                                            <div className="res-edu-period">2022 – 2025</div>
                                            <ul className="res-bullets">
                                                <li>Core Computer Science concepts and programming fundamentals</li>
                                                <li>Database management, web technologies, and software engineering</li>
                                                <li>OOP concepts, data structures, and algorithms</li>
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Certifications */}
                                    <div className="res-section">
                                        <h2 className="res-section-title"><FaCertificate /> Certifications</h2>
                                        {[
                                            { name: 'Full Stack Web Development', issuer: 'MERN Stack Bootcamp', year: '2025' },
                                            { name: 'React.js Fundamentals', issuer: 'Online Certification', year: '2025' },
                                            { name: 'JavaScript – Modern ES6+', issuer: 'JavaScript Course', year: '2025' },
                                            { name: 'Node.js & Express.js', issuer: 'Backend Development', year: '2025' },
                                            { name: 'Responsive Web Design', issuer: 'freeCodeCamp', year: '2025' },
                                            { name: 'MongoDB Basics', issuer: 'MongoDB University', year: '2025' },
                                        ].map((cert, i) => (
                                            <div key={i} className="res-cert-item">
                                                <div className="res-cert-name">{cert.name}</div>
                                                <div className="res-cert-meta">{cert.issuer} · <span>{cert.year}</span></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className="res-col-right">

                                    {/* Skills */}
                                    <div className="res-section">
                                        <h2 className="res-section-title"><FaCode /> Technical Skills</h2>

                                        <div className="res-skill-group">
                                            <div className="res-skill-group-title">
                                                <FaCode /> Frontend
                                            </div>
                                            {[
                                                { name: 'React.js', pct: 88 },
                                                { name: 'JavaScript (ES6+)', pct: 85 },
                                                { name: 'HTML5 / CSS3', pct: 95 },
                                                { name: 'Tailwind CSS', pct: 85 },
                                                { name: 'Bootstrap', pct: 80 },
                                            ].map(s => (
                                                <div key={s.name} className="res-skill-bar-row">
                                                    <div className="res-skill-bar-label">
                                                        <span>{s.name}</span><span>{s.pct}%</span>
                                                    </div>
                                                    <div className="res-skill-track">
                                                        <div className="res-skill-fill" style={{ width: `${s.pct}%` }} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="res-skill-group">
                                            <div className="res-skill-group-title">
                                                <FaServer /> Backend
                                            </div>
                                            {[
                                                { name: 'Node.js', pct: 80 },
                                                { name: 'Express.js', pct: 78 },
                                                { name: 'REST APIs / JWT', pct: 82 },
                                            ].map(s => (
                                                <div key={s.name} className="res-skill-bar-row">
                                                    <div className="res-skill-bar-label">
                                                        <span>{s.name}</span><span>{s.pct}%</span>
                                                    </div>
                                                    <div className="res-skill-track">
                                                        <div className="res-skill-fill" style={{ width: `${s.pct}%` }} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="res-skill-group">
                                            <div className="res-skill-group-title">
                                                <FaDatabase /> Database
                                            </div>
                                            {[
                                                { name: 'MongoDB', pct: 75 },
                                                { name: 'MySQL', pct: 70 },
                                            ].map(s => (
                                                <div key={s.name} className="res-skill-bar-row">
                                                    <div className="res-skill-bar-label">
                                                        <span>{s.name}</span><span>{s.pct}%</span>
                                                    </div>
                                                    <div className="res-skill-track">
                                                        <div className="res-skill-fill" style={{ width: `${s.pct}%` }} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="res-skill-group">
                                            <div className="res-skill-group-title">
                                                <FaTools /> Tools
                                            </div>
                                            <div className="res-tools-chips">
                                                {['Git', 'GitHub', 'VS Code', 'Postman', 'Netlify', 'Framer Motion', 'Figma'].map(t => (
                                                    <span key={t} className="res-tool-chip">{t}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            {/* ── Projects ── */}
                            <div className="res-section">
                                <h2 className="res-section-title"><FaCode /> Key Projects</h2>
                                <div className="res-projects-grid">
                                    {[
                                        {
                                            name: 'Portfolio Website',
                                            tech: 'React.js, Node.js, CSS3, Framer Motion',
                                            desc: 'A premium full-stack portfolio with glassmorphism design, dark mode, smooth animations, and a working contact form via Node.js/Nodemailer.',
                                        },
                                        {
                                            name: 'Full Stack MERN App',
                                            tech: 'MongoDB, Express.js, React.js, Node.js',
                                            desc: 'End-to-end web application featuring JWT authentication, RESTful APIs, CRUD operations, and responsive UI.',
                                        },
                                        {
                                            name: 'Blossom Bakery Website',
                                            tech: 'HTML5, CSS3, JavaScript',
                                            desc: 'A fully responsive e-commerce bakery site with product carousel, WhatsApp order modal, and interactive animations.',
                                        },
                                    ].map((proj, i) => (
                                        <div key={i} className="res-project-card">
                                            <div className="res-project-name">{proj.name}</div>
                                            <div className="res-project-tech">{proj.tech}</div>
                                            <p className="res-project-desc">{proj.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* ── Footer strip ── */}
                            <div className="res-footer-strip">
                                <span>Open to Work · Available Immediately</span>
                                <span className="res-footer-accent">Class of 2025 🎓</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

function getResumeStyles() {
    return `
        .res-header { background: linear-gradient(135deg,#FF69B4,#ff9ebd); color:white; padding:28px 32px; display:flex; justify-content:space-between; align-items:flex-start; gap:24px; }
        .res-header-left { display:flex; align-items:center; gap:16px; }
        .res-avatar { width:60px; height:60px; background:rgba(255,255,255,0.25); border-radius:16px; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:18px; letter-spacing:1px; border:2px solid rgba(255,255,255,0.4); }
        .res-name { font-family:'Playfair Display',serif; font-size:26px; font-weight:800; }
        .res-role { font-size:13px; opacity:0.9; margin-top:4px; }
        .res-contacts { display:flex; flex-direction:column; gap:5px; align-items:flex-end; }
        .res-contact-item { display:flex; align-items:center; gap:6px; font-size:11.5px; color:white; opacity:0.9; text-decoration:none; }
        .resume-print-wrapper { max-width:900px; margin:0 auto; }
        .res-section { padding: 20px 32px; border-bottom:1px solid #f0e0e8; }
        .res-section-title { display:flex; align-items:center; gap:8px; font-size:13px; font-weight:700; color:#FF69B4; text-transform:uppercase; letter-spacing:1.5px; margin-bottom:14px; }
        .res-summary { font-size:13px; color:#555; line-height:1.8; }
        .res-two-col { display:grid; grid-template-columns:1fr 1.2fr; }
        .res-col-left { padding:20px 24px; border-right:1px solid #f0e0e8; }
        .res-col-right { padding:20px 24px; }
        .res-col-left .res-section, .res-col-right .res-section { padding:0 0 18px 0; border-bottom:none; margin-bottom:18px; border-bottom:1px solid #f5e8ed; }
        .res-edu-degree { font-weight:700; font-size:13px; color:#2D2D2D; }
        .res-edu-school { color:#FF69B4; font-size:12px; font-weight:600; margin-top:2px; }
        .res-edu-period { font-size:11px; color:#999; margin:3px 0 8px; }
        .res-bullets { padding-left:16px; }
        .res-bullets li { font-size:12px; color:#666; line-height:1.7; }
        .res-cert-item { margin-bottom:8px; }
        .res-cert-name { font-size:12.5px; font-weight:600; color:#2D2D2D; }
        .res-cert-meta { font-size:11px; color:#888; }
        .res-cert-meta span { color:#FF69B4; font-weight:600; }
        .res-skill-group { margin-bottom:14px; }
        .res-skill-group-title { font-size:11px; font-weight:700; color:#FF69B4; text-transform:uppercase; letter-spacing:1px; margin-bottom:8px; display:flex; align-items:center; gap:5px; }
        .res-skill-bar-row { margin-bottom:6px; }
        .res-skill-bar-label { display:flex; justify-content:space-between; font-size:11.5px; color:#555; margin-bottom:3px; }
        .res-skill-track { background:#f5e0ea; border-radius:4px; height:5px; }
        .res-skill-fill { background:linear-gradient(90deg,#FF69B4,#ff9ebd); height:5px; border-radius:4px; }
        .res-tools-chips { display:flex; flex-wrap:wrap; gap:5px; }
        .res-tool-chip { background:#fff0f5; color:#FF69B4; border:1px solid #ffb6c1; font-size:10.5px; padding:2px 9px; border-radius:10px; font-weight:600; }
        .res-projects-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; }
        .res-project-card { background:#fff8fa; border:1px solid #f0dde6; border-radius:10px; padding:14px 16px; }
        .res-project-name { font-size:13px; font-weight:700; color:#2D2D2D; margin-bottom:4px; }
        .res-project-tech { font-size:10.5px; color:#FF69B4; font-weight:600; margin-bottom:6px; }
        .res-project-desc { font-size:11px; color:#666; line-height:1.6; }
        .res-footer-strip { background:linear-gradient(135deg,#FF69B4,#ff9ebd); color:white; padding:12px 32px; display:flex; justify-content:space-between; align-items:center; font-size:12px; font-weight:600; }
        .res-footer-accent { font-size:13px; }
    `;
}

export default ResumeModal;
