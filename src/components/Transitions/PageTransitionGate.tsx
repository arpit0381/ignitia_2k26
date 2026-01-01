"use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './PageTransitionGate.module.scss';
import { usePathname } from 'next/navigation';

export default function PageTransitionGate() {
    const containerRef = useRef<HTMLDivElement>(null);
    const leftRef = useRef<HTMLDivElement>(null);
    const rightRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();
    const [shouldRender, setShouldRender] = useState(false);

    useEffect(() => {
        // Logic: 
        // 1. If it's the very first load (preloader active), NO GATE.
        // 2. If we are on the Home Page ('/'), NO GATE (user wants it excluded).
        // 3. Otherwise (navigating to About, Team, etc.), SHOW GATE.

        const hasLoaded = sessionStorage.getItem('ignitia_loaded');
        const isHomePage = pathname === '/';

        if (!hasLoaded) {
            // First ever load -> Preloader handles it
            sessionStorage.setItem('ignitia_loaded', 'true');
            setShouldRender(false);
        } else if (isHomePage) {
            // Navigating back to Home -> No Gate
            setShouldRender(false);
        } else {
            // Navigating to internal page -> Show Gate
            setShouldRender(true);
        }
    }, [pathname]);

    useEffect(() => {
        if (!shouldRender || !containerRef.current) return;

        const ctx = gsap.context(() => {

            const tl = gsap.timeline({ defaults: { ease: "power4.out", duration: 0.8 } });

            // Initial State: Closed (Visible)
            gsap.set([leftRef.current, rightRef.current], { xPercent: 0 });
            gsap.set(containerRef.current, { display: 'flex' });

            // Open Animation
            tl.to([leftRef.current, rightRef.current], {
                delay: 0,
                xPercent: (i) => i === 0 ? -100 : 100,
                onComplete: () => {
                    if (containerRef.current) containerRef.current.style.display = 'none';
                }
            });

        }, containerRef);

        return () => ctx.revert();
    }, [shouldRender]);

    if (!shouldRender) return null;

    return (
        <div ref={containerRef} className={styles.gateOverlay}>
            <div ref={leftRef} className={styles.leftGate}>
                <img src="/images/gate-mandala.png" alt="" className={styles.mandalaHalf} />
            </div>
            <div ref={rightRef} className={styles.rightGate}>
                <img src="/images/gate-mandala.png" alt="" className={styles.mandalaHalf} />
            </div>
        </div>
    );
}
