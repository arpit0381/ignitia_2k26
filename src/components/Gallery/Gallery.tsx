"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Gallery.module.scss';

gsap.registerPlugin(ScrollTrigger);

const images = [
    "/images/th1.png", "/images/th2.jpg", "/images/th3.jpg", "/images/th4.jpg",
    "/images/th2.jpg", "/images/th1.png", "/images/th4.jpg", "/images/th3.jpg",
    "/images/th3.jpg", "/images/th4.jpg", "/images/th1.png", "/images/th2.jpg",
];

export default function Gallery() {
    const containerRef = useRef<HTMLDivElement>(null);
    const col1Ref = useRef<HTMLDivElement>(null);
    const col2Ref = useRef<HTMLDivElement>(null);
    const col3Ref = useRef<HTMLDivElement>(null);
    const col4Ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            // Parallax Effect
            // Col 1 & 3 move UP
            gsap.to(col1Ref.current, {
                yPercent: -20,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.5
                }
            });

            gsap.to(col2Ref.current, {
                yPercent: 30, // Moves down in contrast
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.5
                }
            });

            gsap.to(col3Ref.current, {
                yPercent: -40, // Up faster
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.5
                }
            });

            gsap.to(col4Ref.current, {
                yPercent: 10,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.5
                }
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className={styles.gallerySection}>
            <div className={styles.bgPattern}></div>

            <div className={styles.header}>
                <h2 className={styles.title}><span>Capturing</span>Moments</h2>
            </div>

            <div className={styles.galleryContainer}>
                {/* Column 1 */}
                <div ref={col1Ref} className={`${styles.column} ${styles.col1}`}>
                    {images.slice(0, 5).map((src, i) => (
                        <div key={i} className={styles.imageCard}>
                            <img src={src} alt="Gallery" className={styles.img} />
                        </div>
                    ))}
                </div>

                {/* Column 2 */}
                <div ref={col2Ref} className={`${styles.column} ${styles.col2}`}>
                    {images.slice(3, 8).map((src, i) => (
                        <div key={i} className={styles.imageCard}>
                            <img src={src} alt="Gallery" className={styles.img} />
                        </div>
                    ))}
                </div>

                {/* Column 3 */}
                <div ref={col3Ref} className={`${styles.column} ${styles.col3}`}>
                    {images.slice(1, 6).map((src, i) => (
                        <div key={i} className={styles.imageCard}>
                            <img src={src} alt="Gallery" className={styles.img} />
                        </div>
                    ))}
                </div>

                {/* Column 4 (Hidden on small screens via CSS potentially, but good for wide) */}
                <div ref={col4Ref} className={`${styles.column} ${styles.col4}`}>
                    {images.slice(4, 9).map((src, i) => (
                        <div key={i} className={styles.imageCard}>
                            <img src={src} alt="Gallery" className={styles.img} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
