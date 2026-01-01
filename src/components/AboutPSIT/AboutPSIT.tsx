"use client";

import styles from './AboutPSIT.module.scss';
import Image from 'next/image';

export default function AboutPSIT() {
    return (
        <section className={styles.section}>
            <div className={styles.bgPattern}></div>

            <div className={styles.container}>
                <div className={styles.imageCol}>
                    <img src="/images/th3.jpg" alt="PSIT Campus" className={styles.mainImg} />
                </div>

                <div className={styles.textCol}>
                    <h1 className={styles.title}>
                        <span>ABOUT</span>
                        PSIT KANPUR
                    </h1>

                    <p className={styles.desc}>
                        <strong>Pranveer Singh Institute of Technology (PSIT)</strong> stands as a beacon of excellence in technical education in North India. Sprawling over 80 acres on the Kanpur-Agra-Delhi National Highway, PSIT is architectural marvel that houses world-class infrastructure.
                    </p>

                    <p className={styles.desc}>
                        With a legacy of academic brilliance and a commitment to innovation, PSIT provides an ecosystem where technology meets creativity. Ignitia, our annual techno-cultural fest, is the embodiment of this spirit—bringing together thousands of students to celebrate art, music, and engineering.
                    </p>

                    <div className={styles.statsRow}>
                        <div className={styles.stat}>
                            <span className={styles.val}>80+</span>
                            <span className={styles.lbl}>ACRES</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.val}>1200+</span>
                            <span className={styles.lbl}>PLACEMENTS</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.val}>No. 1</span>
                            <span className={styles.lbl}>IN UP</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
