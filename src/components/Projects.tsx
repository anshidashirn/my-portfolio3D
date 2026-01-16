import React from 'react';
import { motion } from 'framer-motion';
import { Github } from 'lucide-react';

const projects = [
    {
        title: "Stepstrong",
        subtitle: "Ankle Sprain Rehab Web Platform",
        tech: ["HTML", "Tailwind CSS", "JS", "Python/Flask", "ML (Scikit-learn)"],
        desc: "A web platform providing ankle sprain rehab guidance, exercises, and educational content using Machine Learning for personalized plans."
    },
    {
        title: "Hikernet",
        subtitle: "Trekking Activity & Community Platform",
        tech: ["React Native", "Node.js", "MongoDB", "OpenStreetMap", "Weather API"],
        desc: "Offers trail tracking, SOS alerts, activity insights, and community features. Includes accurate GPS tracking and photo tagging."
    },
    {
        title: "CertiChain",
        subtitle: "Blockchain Certificate System",
        tech: ["Python", "Ethereum", "HTML/CSS/JS"],
        desc: "Secure certificate issuance and verification system using Ethereum smart contracts to prevent tampering and ensure authenticity."
    }
];

const Projects: React.FC = () => {
    return (
        <section id="projects" style={{ padding: 'var(--spacing-section) 0' }}>
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Featured Projects
                </motion.h2>

                <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)',
                                gap: '2rem',
                                background: 'var(--color-card-bg)',
                                borderRadius: '20px',
                                overflow: 'hidden',
                                border: '1px solid #333'
                            }}
                            initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                        >
                            {/* Image Placeholder area */}
                            <div style={{
                                background: 'linear-gradient(45deg, #222, #333)',
                                minHeight: '300px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <span style={{ color: '#555', fontSize: '1.2rem' }}>Project Preview</span>
                            </div>

                            <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <h3 style={{ color: 'var(--color-primary)', fontSize: '2rem', marginBottom: '0.5rem' }}>{project.title}</h3>
                                <h4 style={{ color: '#fff', marginBottom: '1rem', fontWeight: '400' }}>{project.subtitle}</h4>
                                <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>{project.desc}</p>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '2rem' }}>
                                    {project.tech.map(t => (
                                        <span key={t} style={{
                                            fontSize: '0.85rem',
                                            padding: '4px 12px',
                                            background: 'rgba(255, 107, 0, 0.1)',
                                            color: 'var(--color-primary)',
                                            borderRadius: '15px'
                                        }}>
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div style={{ display: 'flex', gap: '20px' }}>
                                    <button className="btn" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', fontSize: '0.9rem' }}>
                                        <Github size={18} /> View Code
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
