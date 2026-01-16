import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
    return (
        <section id="about" style={{ padding: 'var(--spacing-section) 0' }}>
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    About Me
                </motion.h2>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginTop: '3rem' }}>
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>Objective</h3>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>
                            Final-year Computer Science student passionate about front-end development. Skilled in HTML, CSS, JavaScript, and React. Enthusiastic about UI/UX, web animations, and building interactive web apps. Quick learner, problem solver, and team player.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h3 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>Education</h3>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <h4 style={{ fontSize: '1.2rem' }}>Government Engineering College Wayanad</h4>
                            <p style={{ color: 'var(--color-text-muted)' }}>B.Tech in Computer Science & Engineering</p>
                            <p style={{ color: 'var(--color-primary)' }}>CGPA: 9.53</p>
                            <span style={{ fontSize: '0.9rem', opacity: 0.7 }}>2022 - Present</span>
                        </div>

                        <div>
                            <h4 style={{ fontSize: '1.2rem' }}>MSP Higher Secondary School, Malappuram</h4>
                            <p style={{ color: 'var(--color-text-muted)' }}>Higher Secondary Education</p>
                            <p style={{ color: 'var(--color-primary)' }}>Percentage: 99.16%</p>
                            <span style={{ fontSize: '0.9rem', opacity: 0.7 }}>2019 - 2021</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
