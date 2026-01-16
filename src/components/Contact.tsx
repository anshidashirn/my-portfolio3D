import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
    return (
        <section id="contact" style={{ padding: 'var(--spacing-section) 0', paddingBottom: '4rem' }}>
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Contact Me
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                    marginTop: '3rem'
                }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 style={{ marginBottom: '1.5rem', color: '#fff' }}>Get in touch</h3>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                            I am currently available for internships and full-time opportunities. Feel free to reach out to me!
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: 'var(--color-text-muted)' }}>
                                <div style={{ width: '40px', height: '40px', background: 'rgba(255, 107, 0, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Phone size={20} color="var(--color-primary)" />
                                </div>
                                <span>7591994463</span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: 'var(--color-text-muted)' }}>
                                <div style={{ width: '40px', height: '40px', background: 'rgba(255, 107, 0, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Mail size={20} color="var(--color-primary)" />
                                </div>
                                <span>anshidashirin3@gmail.com</span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: 'var(--color-text-muted)' }}>
                                <div style={{ width: '40px', height: '40px', background: 'rgba(255, 107, 0, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <MapPin size={20} color="var(--color-primary)" />
                                </div>
                                <span>Malappuram, Kerala</span>
                            </div>

                            <a href="https://linkedin.com/in/anshida-shirin" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '15px', color: 'var(--color-text-muted)' }}>
                                <div style={{ width: '40px', height: '40px', background: 'rgba(255, 107, 0, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Linkedin size={20} color="var(--color-primary)" />
                                </div>
                                <span>linkedin.com/in/anshida-shirin</span>
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        style={{
                            background: 'var(--color-card-bg)',
                            padding: '2rem',
                            borderRadius: '20px',
                            border: '1px solid #333'
                        }}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        {/* Simple form placeholder */}
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <input type="text" placeholder="Your Name" style={{ background: '#0a0a0a', border: '1px solid #333', padding: '12px', borderRadius: '8px', color: '#fff' }} />
                            <input type="email" placeholder="Your Email" style={{ background: '#0a0a0a', border: '1px solid #333', padding: '12px', borderRadius: '8px', color: '#fff' }} />
                            <textarea rows={4} placeholder="Message" style={{ background: '#0a0a0a', border: '1px solid #333', padding: '12px', borderRadius: '8px', color: '#fff' }}></textarea>
                            <button className="btn" style={{ marginTop: '1rem' }}>Send Message</button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
