"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Throwback.module.scss';

gsap.registerPlugin(ScrollTrigger);

const photos = [
    { id: 1, src: '/images/th1.png', w: 300, h: 200, x: -350, y: -100, rot: -15, fromX: -1000, fromY: -200 },
    { id: 2, src: '/images/th2.jpg', w: 250, h: 350, x: -150, y: 50, rot: 5, fromX: -800, fromY: 500 },
    { id: 3, src: '/images/th3.jpg', w: 320, h: 220, x: 50, y: -150, rot: 5, fromX: 0, fromY: -1000 },
    { id: 4, src: '/images/th4.jpg', w: 280, h: 280, x: 250, y: -50, rot: -5, fromX: 800, fromY: -300 },
    { id: 5, src: '/images/th1.png', w: 300, h: 200, x: 350, y: 150, rot: 10, fromX: 1000, fromY: 500 },
    { id: 6, src: '/images/th2.jpg', w: 250, h: 300, x: 0, y: 180, rot: -8, fromX: 0, fromY: 1000 },
];

export default function Throwback() {
    const containerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            cardsRef.current.forEach((card, i) => {
                if (!card) return;
                const config = photos[i];

                gsap.fromTo(card,
                    {
                        x: config.fromX,
                        y: config.fromY,
                        rotation: config.rot * 3,
                        opacity: 0,
                        scale: 0.5
                    },
                    {
                        x: config.x,
                        y: config.y,
                        rotation: config.rot,
                        opacity: 1,
                        scale: 1,
                        duration: 1.5,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: "top 70%",
                            end: "center center",
                            scrub: 1,
                        }
                    }
                );
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className={styles.throwbackSection}>
            <h2 className={styles.title}>Throwbacks</h2>
            <div className={styles.bgPattern} />

            <div className={styles.collageContainer}>
                {photos.map((photo, index) => (
                    <div
                        key={photo.id}
                        ref={el => { cardsRef.current[index] = el; }}
                        className={styles.photoCard}
                        style={{
                            width: photo.w,
                            height: photo.h,
                        }}
                    >
                        <img
                            src={photo.src}
                            alt={`Throwback ${index + 1}`}
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover'
                            }}
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}
