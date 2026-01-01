"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './Hero.module.scss';
import { FaInstagram, FaLinkedinIn, FaYoutube, FaFacebookF, FaDiscord, FaWhatsapp, FaTwitter } from "react-icons/fa";
import Link from 'next/link';

export default function Hero() {
    const heroRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const btnRef = useRef<HTMLButtonElement>(null);
    const dockRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // ROBUST INIT: Set initial states immediately preventing FOUC
            // We hide elements initially using GSAP so they don't 'flash' before hiding
            if (dockRef.current) gsap.set(dockRef.current, { x: 100, opacity: 0 });
            if (btnRef.current) gsap.set(btnRef.current, { scale: 0.8, opacity: 0 });
            // For text children, we select them safely
            const textChildren = textRef.current?.children || [];
            if (textChildren.length) gsap.set(textChildren, { y: 30, opacity: 0 });

            // Subtitle
            const subtitle = heroRef.current?.querySelector(`.${styles.subtitle}`);
            if (subtitle) gsap.set(subtitle, { x: -20, opacity: 0 });


            // Animation Timeline
            // Reduce delay to 0.2s for snappier feel
            const tl = gsap.timeline({ delay: 0.2 });

            // Text Entrance - Animate TO final state
            if (textChildren.length) {
                tl.to(textChildren, {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power3.out"
                });
            }

            // Subtitle
            if (subtitle) {
                tl.to(subtitle, {
                    x: 0,
                    opacity: 1,
                    duration: 0.6,
                    ease: "power2.out"
                }, "-=0.4");
            }

            // Register Button
            if (btnRef.current) {
                tl.to(btnRef.current, {
                    scale: 1,
                    opacity: 1,
                    duration: 0.5,
                    ease: "back.out(1.7)"
                }, "-=0.3");
            }

            // Social Dock Slide In
            if (dockRef.current) {
                tl.to(dockRef.current, {
                    x: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: "power3.out"
                }, "-=0.6");

                // Icons pop
                const icons = dockRef.current.children;
                if (icons.length > 0) {
                    gsap.fromTo(icons,
                        { x: 20, opacity: 0 },
                        { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "back.out(1.2)" }
                    ); // Run this in parallel or part of TL? 
                    // Let's add it to TL to be safe
                    // Actually better to just use .to if we 'set' them? 
                    // Let's stick to the current flow, but ensure timeline is clean.
                }
            }

        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={heroRef} className={styles.heroSection}>

            {/* Background Video */}
            <video
                className={styles.videoBg}
                autoPlay
                muted
                loop
                playsInline
                poster="/images/hero-bg.png"
            >
                <source src="/images/vid 1.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            <div className={styles.overlay}></div>

            {/* Vertical Social Dock (Right Side) */}
            <div ref={dockRef} className={styles.socialDock} style={{ opacity: 0 }}> {/* Inline style fallback to prevent flash */}
                <Link href="#" className={styles.socialIcon} title="Instagram"><FaInstagram /></Link>
                <Link href="#" className={styles.socialIcon} title="LinkedIn"><FaLinkedinIn /></Link>
                <Link href="#" className={styles.socialIcon} title="YouTube"><FaYoutube /></Link>
                <Link href="#" className={styles.socialIcon} title="X"><FaTwitter /></Link>
                <Link href="#" className={styles.socialIcon} title="Facebook"><FaFacebookF /></Link>
                <Link href="#" className={styles.socialIcon} title="Discord"><FaDiscord /></Link>
                <Link href="#" className={styles.socialIcon} title="Whatsapp"><FaWhatsapp /></Link>
            </div>

            {/* Bottom Left: Title */}
            <div className={styles.bottomLeft}>
                <div ref={textRef} className={styles.textLogoContainer}>
                    <p className={styles.cursiveText}>Annual TechFest</p>
                    <p className={styles.presentsText}>&mdash; PRESENTS &mdash;</p>
                    <h1 className={styles.mainTitleText}>ignitia &apos;26</h1>
                </div>
                <div style={{ marginTop: '10px' }}>
                    <p className={styles.subtitle}>Unleash The Future</p>
                </div>
            </div>

            {/* Bottom Right: Register */}
            <div className={styles.bottomRight}>
                <Link href="/register">
                    <button ref={btnRef} className={styles.registerBtn}>Register</button>
                </Link>
            </div>
        </section>
    );
}
