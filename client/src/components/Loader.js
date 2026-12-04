import React from 'react';
import { motion } from 'framer-motion';
import './Loader.css';

function Loader() {
    return (
        <div className="loader-wrapper">
            <motion.div
                className="loader-content"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <div className="loader-logo">
                    <span>FF</span>
                </div>
                <motion.div
                    className="loader-text"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    Fida Fathima T
                </motion.div>
                <motion.p
                    className="loader-sub"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    Full Stack Developer
                </motion.p>
                <div className="loader-bar">
                    <motion.div
                        className="loader-bar-fill"
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 1.8, ease: 'easeInOut' }}
                    />
                </div>
                <div className="loader-dots">
                    {[0, 1, 2].map(i => (
                        <motion.span
                            key={i}
                            className="dot"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }}
                        />
                    ))}
                </div>
            </motion.div>
        </div>
    );
}

export default Loader;
