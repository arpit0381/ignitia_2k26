"use client";

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { FaSatelliteDish, FaCheckCircle } from 'react-icons/fa';
import styles from './ContactPage.module.scss';

export default function ContactPage() {
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
    const formRef = useRef<HTMLFormElement>(null);
    const globeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Animate elements in
        const ctx = gsap.context(() => {
            gsap.from("." + styles.visualSide, { opacity: 0, x: -50, duration: 1, ease: "power2.out" });
            gsap.from("." + styles.formSide, { opacity: 0, x: 50, duration: 1, delay: 0.3, ease: "power2.out" });
        });
        return () => ctx.revert();
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');

        // Simulate Transmission
        gsap.to(formRef.current, { opacity: 0.5, scale: 0.98, duration: 0.2, yoyo: true, repeat: 3 });

        setTimeout(() => {
            setStatus('sent');
            // Success Animation
            gsap.fromTo("." + styles.successMessage,
                { scale: 0.8, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
            );
        }, 2000);
    };

    return (
        <section className={styles.contactSection}>
            <div className={styles.bgHexGrid}></div>

            <div className={styles.container}>
                {/* Left: 3D Hologram */}
                <div className={styles.visualSide}>
                    <div ref={globeRef} className={styles.holoGlobe}>
                        <div className={styles.globeGrid}></div>
                        <div className={styles.ring}></div>
                        {/* Particles or orbital markers could go here */}
                    </div>
                </div>

                {/* Right: Terminal Form */}
                <div className={styles.formSide}>
                    {status === 'sent' ? (
                        <div className={styles.successMessage}>
                            <FaCheckCircle style={{ fontSize: '4rem', color: '#D4AF37', marginBottom: '1rem' }} />
                            <h3>Transmission Received</h3>
                            <p>Our uplink has confirmed your message. Stand by for response.</p>
                            <button
                                className={styles.submitBtn}
                                onClick={() => setStatus('idle')}
                                style={{ marginTop: '2rem', background: 'transparent', border: '1px solid #D4AF37', color: '#D4AF37' }}
                            >
                                Send New Signal
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className={styles.terminalHeader}>
                                <h2>GLOBAL <span>UPLINK</span></h2>
                                <p>Secure Channel: ENCRYPTED // ID-2026</p>
                            </div>

                            <form ref={formRef} onSubmit={handleSubmit} className={styles.formGrid}>
                                <div className={styles.inputGroup}>
                                    <label>IDENTIFIER (NAME)</label>
                                    <input type="text" required placeholder="Enter Your Name..." />
                                </div>

                                <div className={styles.inputGroup}>
                                    <label>FREQUENCY (EMAIL)</label>
                                    <input type="email" required placeholder="access@domain.com..." />
                                </div>

                                <div className={styles.inputGroup}>
                                    <label>TRANSMISSION DATA (MESSAGE)</label>
                                    <textarea required placeholder="Type your message here..."></textarea>
                                </div>

                                <button type="submit" className={styles.submitBtn} disabled={status === 'sending'}>
                                    {status === 'sending' ? 'TRANSMITTING...' : 'INITIATE UPLINK'} <FaSatelliteDish style={{ marginLeft: '10px' }} />
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
}
