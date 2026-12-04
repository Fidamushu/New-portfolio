import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGraduationCap, FaCertificate, FaBook } from 'react-icons/fa';
import academicImg from '../assets/academic.png';
import './Education.css';

const education = [
    {
        icon: <FaGraduationCap />,
        type: 'Degree',
        title: 'Bachelor of Computer Applications',
        institution: 'University College',
        period: '2022 – 2025',
        desc: 'Studied core computer science concepts, programming fundamentals, database management, and web technologies.',
        color: '#FF69B4',
        badge: 'https://img.magnific.com/premium-psd/class-2025-3d-icon-congratulation-graduates-design-template-with-black-cap_81863-12462.jpg?w=2000',
    },
];

const certifications = [
    { title: 'Full Stack Web Development', issuer: 'MERN Stack Bootcamp', year: '2025', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80' },
    { title: 'React.js Fundamentals', issuer: 'Online Certification', year: '2025', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&q=80' },
    { title: 'JavaScript – Modern ES6+', issuer: 'JavaScript Course', year: '2025', image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=400&q=80' },
    { title: 'Node.js & Express.js', issuer: 'Backend Development', year: '2025', image: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=400&q=80' },
    { title: 'Responsive Web Design', issuer: 'freeCodeCamp', year: '2025', image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=400&q=80' },
    { title: 'MongoDB Basics', issuer: 'MongoDB University', year: '2025', image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=400&q=80' },
];

function Education() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section id="education" className="section section-alt">
            <div className="container" ref={ref}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-tag">Learning Journey</span>
                    <h2 className="section-title">Education &amp; <span>Certifications</span></h2>
                    <p className="section-subtitle">My academic background and continuous learning achievements</p>
                </motion.div>

                <div className="education-layout">
                    {/* Certifications (Moved to Top) */}
                    <motion.div
                        className="education-right"
                        initial={{ opacity: 0, y: 40 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2 }}
                    >
                        <h3 className="edu-section-title"><FaCertificate /> Certifications</h3>
                       
                        <div className="certs-grid">
                            {certifications.map((cert, i) => (
                                <motion.div
                                    key={i}
                                    className="cert-card glass-card"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.3 + i * 0.08 }}
                                    whileHover={{ y: -4 }}
                                >
                                    <div className="cert-preview">
                                        <img src={cert.image} alt={cert.title} className="cert-preview-img" />
                                    </div>
                                    <div className="cert-card-content">
                                        <h5 className="cert-title">{cert.title}</h5>
                                        <p className="cert-issuer">{cert.issuer}</p>
                                        <span className="cert-year">{cert.year}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Degree (Moved to Bottom) */}
                    <motion.div
                        className="education-left"
                        initial={{ opacity: 0, y: 40 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.4 }}
                    >
                        <h3 className="edu-section-title"><FaGraduationCap /> Academic Education</h3>
                        {education.map((edu, i) => (
                            <div key={i} className="edu-card glass-card">
                                <div className="edu-image-container">
                                    <img src={academicImg} alt="Academic Education" className="edu-featured-image" />
                                </div>
                                <div className="edu-details">
                                    <div className="edu-badge">
                                        <img src={edu.badge} alt="Class 2025 graduation badge" className="edu-badge-img" />
                                    </div>
                                    <span className="edu-type">{edu.type}</span>
                                    <h4 className="edu-title">{edu.title}</h4>
                                    <p className="edu-institution">{edu.institution}</p>
                                    <span className="edu-period">{edu.period}</span>
                                    <p className="edu-desc">{edu.desc}</p>
                                </div>
                            </div>
                        ))}

                        {/* Courses */}
                        <div className="courses-card glass-card">
                            <h4 className="courses-title"><FaBook /> Key Courses</h4>
                            <div className="courses-list">
                                {['Data Structures', 'Algorithms', 'Database Management', 'Web Technologies', 'OOP Concepts', 'Software Engineering'].map(c => (
                                    <span key={c} className="course-chip">{c}</span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default Education;
