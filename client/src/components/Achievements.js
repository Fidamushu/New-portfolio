import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { FaRocket, FaBolt, FaTrophy, FaBriefcase, FaStar, FaLaptopCode } from 'react-icons/fa';
import './Achievements.css';

const stats = [
    { value: 15, suffix: '+', label: 'Projects Completed', icon: <FaRocket color="#FF69B4" />, desc: 'Real-world applications built' },
    { value: 10, suffix: '+', label: 'Technologies', icon: <FaBolt color="#FF69B4" />, desc: 'Tools and frameworks mastered' },
    { value: 6, suffix: '+', label: 'Certifications', icon: <FaTrophy color="#FF69B4" />, desc: 'Professional achievements earned' },
    { value: 1, suffix: '+', label: 'Years Experience', icon: <FaBriefcase color="#FF69B4" />, desc: 'Of hands-on development' },
    { value: 100, suffix: '%', label: 'Commitment', icon: <FaStar color="#FF69B4" />, desc: 'To quality and excellence' },
    { value: 500, suffix: '+', label: 'Hours Coded', icon: <FaLaptopCode color="#FF69B4" />, desc: 'Of focused development time' },
];

function Achievements() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

    return (
        <section id="achievements" className="section achievements-section">
            {/* Animated background */}
            <div className="achieve-bg">
                <motion.div className="achieve-circle c1" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 8, repeat: Infinity }} />
                <motion.div className="achieve-circle c2" animate={{ scale: [1, 0.8, 1] }} transition={{ duration: 10, repeat: Infinity, delay: 1 }} />
            </div>

            <div className="container" ref={ref}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-tag achieve-tag">By The Numbers</span>
                    <h2 className="section-title achieve-title">My <span>Achievements</span></h2>
                    <p className="section-subtitle achieve-sub">Numbers that speak for themselves</p>
                </motion.div>

                <div className="stats-grid">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            className="stat-card glass-card"
                            initial={{ opacity: 0, y: 40, scale: 0.9 }}
                            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                            transition={{ delay: 0.1 + i * 0.1 }}
                            whileHover={{ y: -6, scale: 1.02 }}
                        >
                            <div className="stat-icon">
                                {stat.icon}
                            </div>
                            <div className="stat-number">
                                {inView && (
                                    <CountUp
                                        end={stat.value}
                                        duration={2.5}
                                        delay={0.3 + i * 0.1}
                                    />
                                )}
                                <span className="stat-suffix">{stat.suffix}</span>
                            </div>
                            <div className="stat-label-main">{stat.label}</div>
                            <div className="stat-desc-small">{stat.desc}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Motivational quote */}
                <motion.div
                    className="achieve-quote"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8 }}
                >
                    <p>"Turning ideas into reality, one line of code at a time. 🌸"</p>
                    <span>— Fida Fathima T</span>
                </motion.div>
            </div>
        </section>
    );
}

export default Achievements;
 