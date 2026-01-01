"use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Testimonials.module.scss';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
    {
        id: 1,
        name: "Anubhav Bassi",
        role: "Stand-up Comedian",
        quote: "Ignitia was a laughter filled rendezvous that I will never forget. The energy of the crowd was absolutely electric!",
    },
    {
        id: 2,
        name: "Raftaar",
        role: "Rapper / Artist",
        quote: "The vibe at PSIT was unreal. Performing here felt like tapping into a powerhouse of energy. One of my best shows!",
    },
    {
        id: 3,
        name: "Zakir Khan",
        role: "Stand-up Comedian",
        quote: "Such a warm welcome and an amazing audience. Ignitia truly knows how to celebrate art and talent.",
    }
];

export default function Testimonials() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const leftGateRef = useRef<HTMLDivElement>(null);
    const rightGateRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);

    const [activeIndex, setActiveIndex] = useState(0);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "+=1500", // Slightly longer scroll distance for smoother control
                    pin: true,
                    scrub: 0.1, // Almost instant response (minimal lag)
                    anticipatePin: 1,
                    onUpdate: (self) => {
                        if (self.progress > 0.15 && !isOpen) {
                            setIsOpen(true);
                        } else if (self.progress < 0.15 && isOpen) {
                            setIsOpen(false);
                        }
                    }
                }
            });

            // Gate Animation - Optimized
            tl.to([leftGateRef.current, rightGateRef.current], {
                xPercent: (i) => i === 0 ? -160 : 160,
                rotationY: (i) => i === 0 ? -100 : 100,
                opacity: 0,
                duration: 2,
                ease: "power1.inOut", // Smooth ease for gate movement
                force3D: true, // Force GPU optimization
            })
                .to(titleRef.current, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 1,
                    ease: "back.out(1.7)",
                    force3D: true
                }, "<+0.2");

        }, sectionRef);

        return () => ctx.revert();
    }, [isOpen]);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isOpen) {
            interval = setInterval(() => {
                setActiveIndex((prev) => (prev + 1) % testimonials.length);
            }, 3500);
        }
        return () => clearInterval(interval);
    }, [isOpen]);

    return (
        <section ref={sectionRef} className={styles.testimonialSection}>

            <div className={styles.spotlight}></div>
            {/* Reduced particles count or CSS-only particles can help performance if JS particles were used, but here we used CSS. Keeping clean. */}

            <div className={styles.gateContainer}>
                <div ref={leftGateRef} className={`${styles.gate} ${styles.leftGate}`}>
                    <img src="/images/gate-mandala.png" alt="" className={styles.mandalaSpinner} />
                    <div className={`${styles.gateCorner} ${styles.tl}`}></div>
                    <div className={`${styles.gateCorner} ${styles.bl}`}></div>
                </div>
                <div ref={rightGateRef} className={`${styles.gate} ${styles.rightGate}`}>
                    <img src="/images/gate-mandala.png" alt="" className={styles.mandalaSpinner} />
                    <div className={`${styles.gateCorner} ${styles.tr}`}></div>
                    <div className={`${styles.gateCorner} ${styles.br}`}></div>
                </div>
            </div>

            <div className={styles.contentContainer}>
                <h2 ref={titleRef} className={styles.title}>Testimonials</h2>

                <div className={styles.cardsStack}>
                    {testimonials.map((t, i) => (
                        <div
                            key={t.id}
                            className={styles.cardWrapper}
                            style={{
                                opacity: isOpen && activeIndex === i ? 1 : 0,
                                transform: isOpen && activeIndex === i ? 'scale(1) translateY(0)' : 'scale(0.8) translateY(20px)',
                                pointerEvents: isOpen && activeIndex === i ? 'all' : 'none',
                                transition: 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                zIndex: isOpen && activeIndex === i ? 10 : 0
                            }}
                        >
                            <div className={styles.card}>
                                <div className={styles.avatar}>
                                    <div style={{
                                        width: '100%',
                                        height: '100%',
                                        background: `linear-gradient(135deg, #D4AF37, #2a1a3e)`
                                    }}></div>
                                </div>
                                <h3 className={styles.name}>{t.name}</h3>
                                <p className={styles.role}>{t.role}</p>

                                <div className={styles.quoteIcon}>“</div>
                                <p className={styles.quote}>{t.quote}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.indicators}>
                    {testimonials.map((_, i) => (
                        <div
                            key={i}
                            className={`${styles.dot} ${isOpen && activeIndex === i ? styles.activeDot : ''}`}
                        ></div>
                    ))}
                </div>
            </div>

        </section>
    );
}
