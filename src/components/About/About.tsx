"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaTrophy, FaCalendarDay, FaUsers, FaBuilding } from "react-icons/fa6"; // Using react-icons
import styles from './About.module.scss';

gsap.registerPlugin(ScrollTrigger);

const stats = [
    { id: 1, icon: <FaBuilding />, value: "70+", label: "Colleges" },
    { id: 2, icon: <FaTrophy />, value: "₹2M+", label: "Prize Pool" },
    { id: 3, icon: <FaCalendarDay />, value: "60+", label: "Events" },
    { id: 4, icon: <FaUsers />, value: "15K+", label: "Footfall" },
];

export default function About() {
    const sectionRef = useRef<HTMLElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const textRef = useRef<HTMLParagraphElement>(null);
    const quoteRef = useRef<HTMLDivElement>(null);
    const statsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%", // Start earlier for better visibility
                    toggleActions: "play none none reverse"
                }
            });

            // 1. Title Fade In + Slide Up
            tl.from(titleRef.current, {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            })
                // 2. Text Paragraphs
                .from(textRef.current, {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out"
                }, "-=0.5")
                // 3. Quote Box Scale Up
                .from(quoteRef.current, {
                    scale: 0.8,
                    opacity: 0,
                    duration: 1,
                    ease: "back.out(1.7)"
                }, "-=0.3")
                // 4. Stats Stagger
                .from(".statItem", {
                    y: 40,
                    opacity: 0,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: "power2.out"
                }, "-=0.5");

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className={styles.aboutSection}>
            <div className={styles.container}>

                {/* Gradient Title */}
                <h2 ref={titleRef} className={styles.title}>
                    About <span>Ignitia</span>
                </h2>

                {/* Description Text */}
                <div className={styles.description}>
                    <p ref={textRef}>
                        Ignitia, the annual techno-cultural fest of PSIT Kanpur, is a grand celebration of innovation, culture, and artistry. Renowned as one of North India&apos;s premier collegiate events, it brings together the brightest minds and most creative souls from across the region.
                        <br /><br />
                        Known for its high-octane energy and futuristic vision, Ignitia serves as the perfect melting pot for technology and tradition. Each year, we witness thousands of students, artists, and tech enthusiasts converging to celebrate the spirit of unity and creativity.
                    </p>
                </div>

                {/* Glowing Quote Box */}
                <div ref={quoteRef} className={styles.quoteBox}>
                    <p className={styles.quoteText}>
                        &quot;Where innovation meets imagination, and code becomes canvas&quot;
                    </p>
                </div>

                {/* Stats Row */}
                <div ref={statsRef} className={styles.statsRow}>
                    {stats.map((stat) => (
                        <div key={stat.id} className={`${styles.statItem} statItem`}>
                            <div className={styles.iconCircle}>
                                {stat.icon}
                            </div>
                            <h3 className={styles.statValue}>{stat.value}</h3>
                            <p className={styles.statLabel}>{stat.label}</p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
