"use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './Preloader.module.scss';
import { usePathname } from 'next/navigation';

export default function Preloader() {
    const containerRef = useRef<HTMLDivElement>(null);
    const coreRef = useRef<HTMLDivElement>(null);
    const percentRef = useRef<HTMLSpanElement>(null);

    const [isComplete, setIsComplete] = useState(false);
    const [percent, setPercent] = useState(0);
    const [status, setStatus] = useState("INITIALIZING CORE");

    const pathname = usePathname();

    useEffect(() => {
        // Basic fix: If not home page, maybe skip preloader or make it faster? 
        // User wants "more unique", let's standard speed always for now to show off.

        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            // Disable scroll
            document.body.style.overflow = 'hidden';

            // 1. Core Build Up (0s - 2s)
            tl.to(coreRef.current, {
                scale: 1,
                opacity: 1,
                duration: 2,
                ease: "power2.inOut"
            });

            // 2. Percent Counter (0s - 3s)
            const counter = { val: 0 };
            tl.to(counter, {
                val: 100,
                duration: 3,
                ease: "power1.inOut",
                onUpdate: () => {
                    const p = Math.floor(counter.val);
                    setPercent(p);
                    // Status Updates based on percent
                    if (p === 20) setStatus("LOADING ASSETS");
                    if (p === 50) setStatus("COMPILING SHADERS");
                    if (p === 80) setStatus("ESTABLISHING UPLINK");
                    if (p === 99) setStatus("IGNITION READY");
                }
            }, "<"); // Run with core build up

            // 3. Climax / Ignition (3s -> 3.5s)
            // Core goes super nova
            tl.to(coreRef.current, {
                scale: 20,
                opacity: 0,
                duration: 0.5,
                ease: "expo.in"
            });

            // 4. White Out & Fade (3.5s -> 4.5s)
            tl.to(containerRef.current, {
                opacity: 0,
                duration: 1,
                ease: "power2.out",
                onComplete: () => {
                    setIsComplete(true);
                    document.body.style.overflow = 'auto'; // Re-enable scroll
                }
            });

        }, containerRef);

        return () => {
            ctx.revert();
            document.body.style.overflow = 'auto';
        };
    }, []); // Run once on mount

    // ROBUST CRASH FIX:
    // Render structure but hide with CSS when complete.
    // This prevents 'removeChild' errors.

    if (isComplete) {
        return <div style={{ display: 'none' }}></div>;
    }

    return (
        <div ref={containerRef} className={styles.preloader}>
            <div className={styles.scanlines}></div>

            <div className={styles.reactorContainer}>
                <div ref={coreRef} className={styles.core}></div>
                <div className={`${styles.ring} ${styles.ring1}`}></div>
                <div className={`${styles.ring} ${styles.ring2}`}></div>
                <div className={`${styles.ring} ${styles.ring3}`}></div>

                <div className={styles.hudTop}></div>
                <div className={styles.hudBottom}></div>
            </div>

            <div className={styles.statusContainer}>
                <span ref={percentRef} className={styles.percent}>{percent}%</span>
                <div className={`${styles.statusText} ${styles.glitch}`} data-text={status}>
                    {status}
                </div>
            </div>
        </div>
    );
}
