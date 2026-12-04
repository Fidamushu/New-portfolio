import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaChevronLeft, FaChevronRight, FaStar, FaQuoteLeft } from 'react-icons/fa';
import './Testimonials.css';

const testimonials = [
    {
        name: 'Ehtisham ul Haq',
        role: 'Mern Stack Developer',
        company: 'Colan infotech',
        text: 'Fida is an exceptional developer! She built our entire e-commerce platform from scratch with beautiful design and flawless functionality. Her attention to detail and passion for clean code is remarkable.',
        rating: 5,
        avatar: '👨‍💼',
        color: '#FF69B4',
    },
    {
        name: 'Safwa',
        role: 'Backend Developer',
        company: 'Aspirasays',
        text: 'Working with Fida was an absolute pleasure. She delivered our React.js project ahead of schedule with pixel-perfect design and excellent performance optimization. Highly recommended!',
        rating: 5,
        avatar: '👩‍💻',
        color: '#ff9ebd',
    },
    {
        name: 'Mohammed Irfan',
        role: 'UI/UX Designer',
        company: 'Creative Studio',
        text: 'Fida perfectly translated my designs into working code. Her understanding of CSS, animations, and responsive design is superb. The final product exceeded all our expectations!',
        rating: 5,
        avatar: '🧑‍🎨',
        color: '#FFB6C1',
    },
    {
        name: 'Sneha Patel',
        role: 'Business Owner',
        company: 'Blossom Boutique',
        text: 'My website looks absolutely stunning! Fida created a beautiful and professional portfolio that instantly impresses visitors. The animations and mobile responsiveness are top-notch.',
        rating: 5,
        avatar: '👩',
        color: '#FF69B4',
    },
];

function Testimonials() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
    const [current, setCurrent] = useState(0);

    const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length);
    const next = () => setCurrent(c => (c + 1) % testimonials.length);

    return (
        <section id="testimonials" className="section">
            <div className="container" ref={ref}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-tag">Client Words</span>
                    <h2 className="section-title">What They <span>Say</span></h2>
                    <p className="section-subtitle">Feedback from amazing clients and collaborators</p>
                </motion.div>

                <motion.div
                    className="testimonials-wrapper"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2 }}
                >
                    <div className="testimonial-slider">
                        <button className="slider-btn prev-btn" onClick={prev} aria-label="Previous">
                            <FaChevronLeft />
                        </button>

                        <div className="testimonial-track">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={current}
                                    className="testimonial-card glass-card"
                                    initial={{ opacity: 0, x: 60 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -60 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <div className="quote-icon" style={{ color: testimonials[current].color }}>
                                        <FaQuoteLeft />
                                    </div>
                                    <div className="stars">
                                        {[...Array(testimonials[current].rating)].map((_, i) => (
                                            <FaStar key={i} style={{ color: '#FFD700' }} />
                                        ))}
                                    </div>
                                    <p className="testimonial-text">{testimonials[current].text}</p>
                                    <div className="testimonial-author">
                                        <div className="author-avatar" style={{ background: `${testimonials[current].color}20` }}>
                                            {testimonials[current].avatar}
                                        </div>
                                        <div className="author-info">
                                            <h4 className="author-name">{testimonials[current].name}</h4>
                                            <p className="author-role">{testimonials[current].role}, {testimonials[current].company}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                        <button className="slider-btn next-btn" onClick={next} aria-label="Next">
                            <FaChevronRight />
                        </button>
                    </div>

                    {/* Dots */}
                    <div className="slider-dots">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                className={`dot-btn ${i === current ? 'active' : ''}`}
                                onClick={() => setCurrent(i)}
                                aria-label={`Go to testimonial ${i + 1}`}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default Testimonials;
