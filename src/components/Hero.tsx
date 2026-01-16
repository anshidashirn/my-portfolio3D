import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail } from 'lucide-react';
import '../styles/global.css';

const Hero: React.FC = () => {
    return (
        <section style={{
            minHeight: '100vh',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '4rem 2rem',
            overflow: 'hidden'
        }}>

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.h2
                        style={{ color: 'var(--color-primary)', fontSize: '1.5rem', marginBottom: '1rem' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                    >
                        Hello, I am
                    </motion.h2>

                    <motion.h1
                        style={{ fontSize: '4rem', marginBottom: '1rem', background: 'linear-gradient(to right, #fff, #888)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                    >
                        Anshida Shirin P
                    </motion.h1>

                    <motion.h3
                        style={{ fontSize: '2rem', color: 'var(--color-text-muted)', marginBottom: '2rem' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                    >
                        Computer Science Student
                    </motion.h3>

                    <motion.div
                        style={{ display: 'flex', justifyContent: 'center', gap: '20px', color: 'var(--color-text-muted)', marginBottom: '3rem' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <MapPin size={20} color="var(--color-primary)" />
                            <span>Malappuram, Kerala</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Mail size={20} color="var(--color-primary)" />
                            <span>anshidashirin3@gmail.com</span>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                    >
                        <a href="#contact" className="btn">Get In Touch</a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
