"use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './Cursor.module.scss';
import { usePathname } from 'next/navigation';

export default function Cursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const outlineRef = useRef<HTMLDivElement>(null);
    const [hovered, setHovered] = useState(false);
    const [clicking, setClicking] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        // Check if device supports hover (not mobile)
        if (window.matchMedia("(hover: none)").matches) return;

        const dot = dotRef.current;
        const outline = outlineRef.current;

        if (!dot || !outline) return;

        // Center initially invisible or offscreen
        gsap.set([dot, outline], { xPercent: -50, yPercent: -50, opacity: 0 });

        // Performance Optimization: quickTo
        const xToDot = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3" });
        const yToDot = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3" });

        // Trailer is slower/smoother
        const xToOutline = gsap.quickTo(outline, "x", { duration: 0.5, ease: "power3" });
        const yToOutline = gsap.quickTo(outline, "y", { duration: 0.5, ease: "power3" });

        let isVisible = false;

        const onMouseMove = (e: MouseEvent) => {
            // First move makes it visible
            if (!isVisible) {
                gsap.to([dot, outline], { opacity: 1, duration: 0.3 });
                isVisible = true;
            }

            xToDot(e.clientX);
            yToDot(e.clientY);
            xToOutline(e.clientX);
            yToOutline(e.clientY);
        };

        const onMouseDown = () => setClicking(true);
        const onMouseUp = () => setClicking(false);

        // Hover Detection
        const onMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const isInteractive = target.closest('a, button, input, textarea, .interactive');
            setHovered(!!isInteractive);
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);
        window.addEventListener('mouseover', onMouseOver);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);
            window.removeEventListener('mouseover', onMouseOver);
        };
    }, [pathname]); // Re-attach if needed, though window listeners persist. Dependency mostly to refresh logic if structure changes.

    return (
        <div className={styles.cursorWrapper}>
            <div ref={dotRef} className={styles.cursorDot}></div>
            <div
                ref={outlineRef}
                className={`${styles.cursorOutline} ${hovered ? styles.active : ''} ${clicking ? styles.clicking : ''}`}
            ></div>
        </div>
    );
}
