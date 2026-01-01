"use client";

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Sponsors.module.scss';

gsap.registerPlugin(ScrollTrigger);

const SPONSORS_DATA = [
    {
        tier: "Co-Powered By",
        items: [
            {
                name: "Rachit Finance Services",
                desc: "Providing expert financial solutions and services in Kanpur. Contact: Ruchi Khullar (9918900376)",
                logo: "/images/partners/rachit.png" // Placeholder path
            },
            {
                name: "Rahul Sweets",
                desc: "A popular sweet shop in Kanpur known for its wide variety of traditional Indian sweets and snacks, loved by locals and visitors alike.",
                logo: "/images/partners/rahul.png"
            }
        ]
    },
    {
        tier: "Platinum Sponsors",
        items: [
            {
                name: "Tanishq",
                desc: "Tanishq is an Indian jewellery brand under Titan Company. Located at Saket Nagar, 127/189A, W-1 Saket Nagar, Opposite Parag Dairy.",
                logo: "/images/partners/tanishq.png"
            },
            {
                name: "Capital Cartel",
                desc: "Capital Cartel is a mutual fund management company offering investment strategies focused on long-term growth and market navigation.",
                logo: "/images/partners/capital.png"
            }
        ]
    },
    {
        tier: "Gold Sponsors",
        items: [
            {
                name: "Kays Jewellers",
                desc: "Kays Jewellers is a renowned Indian jewellery brand offering exquisite craftsmanship and luxury. Emerald Garden, Kays Jewels Pvt Ltd Plot No. C-1, 7/102, Swaroop Nagar.",
                logo: "/images/partners/kays.png"
            },
            {
                name: "Deep Wealth",
                desc: "Deep Wealth is a top independent financial distributor in North India, specializing in trust-based investment solutions. 11/26, Kalyanpur, Kanpur.",
                logo: "/images/partners/deep.png"
            }
        ]
    }
];

// Flatten for easier selection logic if needed, but keeping nested is fine for list rendering
type Sponsor = { name: string; desc: string; logo: string; tier: string };

export default function Sponsors() {
    const [activeSponsor, setActiveSponsor] = useState<Sponsor>({
        ...SPONSORS_DATA[0].items[0],
        tier: SPONSORS_DATA[0].tier
    });

    const displayRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Animate content on change
        if (contentRef.current) {
            gsap.fromTo(contentRef.current,
                { opacity: 0, scale: 0.95 },
                { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }
            );
        }
    }, [activeSponsor]);

    const handleSelect = (s: { name: string; desc: string; logo: string }, tier: string) => {
        setActiveSponsor({ ...s, tier });
    };

    return (
        <section id="sponsors" className={styles.sponsorsSection}>
            <div className={styles.bgPattern}></div>

            <h2 className={styles.title}>Our <span>Alliance</span></h2>

            <div className={styles.container}>
                {/* Left: List */}
                <div className={styles.sponsorList}>
                    {SPONSORS_DATA.map((group, idx) => (
                        <div key={idx} className={styles.tierGroup}>
                            <div className={styles.tierTitle}>{group.tier}</div>
                            {group.items.map((s, sIdx) => (
                                <div
                                    key={sIdx}
                                    className={`${styles.sponsorItem} ${activeSponsor.name === s.name ? styles.active : ''}`}
                                    onMouseEnter={() => handleSelect(s, group.tier)}
                                    // Make clickable for mobile
                                    onClick={() => handleSelect(s, group.tier)}
                                >
                                    {s.name}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                {/* Right: Holographic Display */}
                <div ref={displayRef} className={styles.displayArea}>
                    <div ref={contentRef} className={styles.holoInfo}>
                        <div className={styles.holoLogo}>
                            {/* Initials as Logo Placeholder since we don't have files */}
                            <span style={{ fontSize: '3rem', fontWeight: 700, fontFamily: 'Orbitron', color: '#D4AF37' }}>
                                {activeSponsor.name.substring(0, 2).toUpperCase()}
                            </span>
                        </div>

                        <div className={styles.sTier}>{activeSponsor.tier}</div>
                        <h3 className={styles.sName}>{activeSponsor.name}</h3>
                        <p className={styles.sDesc}>{activeSponsor.desc}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
