import React from 'react';
import { motion } from 'framer-motion';

const Experience: React.FC = () => {
    return (
        <section id="experience" style={{ padding: 'var(--spacing-section) 0' }}>
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Internships
                </motion.h2>

                <div style={{ maxWidth: '800px', margin: '3rem auto 0' }}>
                    <motion.div
                        style={{
                            borderLeft: '2px solid var(--color-primary)',
                            paddingLeft: '2rem',
                            position: 'relative',
                            marginBottom: '3rem'
                        }}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div style={{
                            position: 'absolute',
                            left: '-9px',
                            top: '0',
                            width: '16px',
                            height: '16px',
                            borderRadius: '50%',
                            background: 'var(--color-primary)'
                        }}></div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Cyberdome (Kerala Police Cyber Division)</h3>
                        <p style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>Cyber Security Intern | 2025 (7 days)</p>
                        <ul style={{ color: 'var(--color-text-muted)', listStyle: 'disc', paddingLeft: '1.5rem' }}>
                            <li>Gained hands-on exposure to network security, digital forensics, and cyber threat awareness</li>
                            <li>Worked with cybersecurity professionals to understand threat response and incident handling procedures</li>
                        </ul>
                    </motion.div>

                    <motion.div
                        style={{
                            borderLeft: '2px solid var(--color-primary)',
                            paddingLeft: '2rem',
                            position: 'relative'
                        }}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <div style={{
                            position: 'absolute',
                            left: '-9px',
                            top: '0',
                            width: '16px',
                            height: '16px',
                            borderRadius: '50%',
                            background: 'var(--color-primary)'
                        }}></div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Genzee Technologies LLP</h3>
                        <p style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>App Development Intern | 2025 (7 days)</p>
                        <ul style={{ color: 'var(--color-text-muted)', listStyle: 'disc', paddingLeft: '1.5rem' }}>
                            <li>Learned the fundamentals of Flutter and Dart for cross-platform mobile app development</li>
                            <li>Assisted in creating basic UI screens and improving layout design for enhanced user experience</li>
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
