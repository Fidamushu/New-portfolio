import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Skills.css';

const skillCategories = [
    {
        title: 'Frontend',
        emoji: '🎨',
        skills: [
            { name: 'HTML5', level: 95, icon: '🌐' },
            { name: 'CSS3', level: 90, icon: '🎨' },
            { name: 'JavaScript', level: 85, icon: '⚡' },
            { name: 'React.js', level: 88, icon: '⚛️' },
            { name: 'Tailwind CSS', level: 85, icon: '💨' },
            { name: 'Bootstrap', level: 80, icon: '🅱️' },
        ]
    },
    {
        title: 'Backend',
        emoji: '⚙️',
        skills: [
            { name: 'Node.js', level: 80, icon: '🌿' },
            { name: 'Express.js', level: 78, icon: '🚂' },
        ]
    },
    {
        title: 'Database',
        emoji: '🗄️',
        skills: [
            { name: 'MongoDB', level: 75, icon: '🍃' },
            { name: 'MySQL', level: 70, icon: '🐬' },
        ]
    },
    {
        title: 'Tools',
        emoji: '🛠️',
        skills: [
            { name: 'Git', level: 82, icon: '🔀' },
            { name: 'GitHub', level: 85, icon: '🐙' },
            { name: 'VS Code', level: 92, icon: '💙' },
            { name: 'Postman', level: 75, icon: '📮' },
            { name: 'Antigravity', level: 80, icon: '🚀' },
            { name: 'Netlify', level: 78, icon: '⬡' },
        ]
    }
];

function SkillBar({ name, level, icon, inView, delay }) {
    return (
        <motion.div
            className="skill-item"
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.5, delay }}
        >
            <div className="skill-header">
                <span className="skill-name">
                    <span className="skill-icon">{icon}</span>
                    {name}
                </span>
                <span className="skill-percent">{level}%</span>
            </div>
            <div className="skill-track">
                <motion.div
                    className="skill-fill"
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${level}%` } : { width: 0 }}
                    transition={{ duration: 1.3, delay: delay + 0.1, ease: [0.34, 1.56, 0.64, 1] }}
                />
            </div>
        </motion.div>
    );
}

function Skills() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
    const [activeTab, setActiveTab] = useState(0);

    return (
        <section id="skills" className="section">
            <div className="container" ref={ref}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                    <span className="section-tag">My Skills</span>
                    <h2 className="section-title">What I <span>Know</span></h2>
                    <p className="section-subtitle">Technologies and tools I use to build remarkable products</p>
                </motion.div>

                {/* Tab buttons */}
                <motion.div
                    className="skills-tabs"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2 }}
                >
                    {skillCategories.map((cat, i) => (
                        <motion.button
                            key={i}
                            className={`skill-tab ${activeTab === i ? 'active' : ''}`}
                            onClick={() => setActiveTab(i)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {cat.emoji} {cat.title}
                        </motion.button>
                    ))}
                </motion.div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        className="skills-panel glass-card"
                        initial={{ opacity: 0, y: 20, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.98 }}
                        transition={{ duration: 0.35, ease: 'easeOut' }}
                    >
                        <div className="skills-grid">
                            {skillCategories[activeTab].skills.map((skill, i) => (
                                <SkillBar
                                    key={skill.name}
                                    {...skill}
                                    inView={inView}
                                    delay={0.05 + i * 0.08}
                                />
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* All skills overview cards */}
                <div className="skills-overview">
                    {skillCategories.map((cat, i) => (
                        <motion.div
                            key={i}
                            className="skills-overview-card glass-card"
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                            onClick={() => setActiveTab(i)}
                            whileHover={{ y: -6, scale: 1.02 }}
                            style={{ cursor: 'pointer' }}
                        >
                            <div className="ov-cat-header">
                                <span className="ov-emoji">{cat.emoji}</span>
                                <h4 className="ov-title">{cat.title}</h4>
                            </div>
                            <div className="ov-badges">
                                {cat.skills.map(s => (
                                    <span key={s.name} className="ov-badge">{s.name}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;
