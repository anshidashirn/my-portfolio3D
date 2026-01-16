import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
    { category: "Programming", items: ["Python", "C", "Java"] },
    { category: "Web Development", items: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "React.js", "Flask"] },
    { category: "Tools & Platforms", items: ["VS Code", "GitHub", "Figma", "Canva", "Blender"] },
    { category: "Machine Learning", items: ["Computational Fundamentals", "Neural Networks", "Deep Learning", "Reinforcement Learning"] }
];

const Skills: React.FC = () => {
    return (
        <section id="skills" style={{ padding: 'var(--spacing-section) 0' }}>
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Skills
                </motion.h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
                    {skillsData.map((skillGroup, index) => (
                        <motion.div
                            key={skillGroup.category}
                            style={{
                                padding: '2rem',
                                background: 'var(--color-bg)', // Slightly darker than section background
                                borderRadius: '16px',
                                border: '1px solid #333',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
                            }}
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10, borderColor: 'var(--color-primary)' }}
                        >
                            <h3 style={{ marginBottom: '1.5rem', color: 'var(--color-primary)' }}>{skillGroup.category}</h3>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                {skillGroup.items.map(item => (
                                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-primary)' }}></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
