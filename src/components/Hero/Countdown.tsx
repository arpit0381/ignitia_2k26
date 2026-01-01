"use client";

import { useEffect, useState } from 'react';

const styles = {
    container: {
        display: 'flex',
        gap: '1rem',
        fontFamily: '"Orbitron", sans-serif',
        color: '#fff',
        textShadow: '0 0 10px rgba(0, 255, 255, 0.5)',
    },
    block: {
        display: 'flex',
        flexDirection: 'column' as const,
        alignItems: 'center',
    },
    number: {
        fontSize: '2rem',
        fontWeight: 700,
        lineHeight: 1,
    },
    label: {
        fontSize: '0.8rem',
        letterSpacing: '0.1em',
        color: '#05d9e8', // Cyan accent
    }
};

export default function Countdown() {
    // Target date: Nov 7th 2026 (Example based on reference Oasis date, adjusted for 2k26)
    const targetDate = new Date('2026-11-07T00:00:00').getTime();
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) {
                clearInterval(interval);
                return;
            }

            setTimeLeft({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div style={styles.container}>
            <div style={styles.block}>
                <span style={styles.number}>{timeLeft.days.toString().padStart(2, '0')}</span>
                <span style={styles.label}>DAYS</span>
            </div>
            <div style={styles.block}>
                <span style={styles.number}>:</span>
            </div>
            <div style={styles.block}>
                <span style={styles.number}>{timeLeft.hours.toString().padStart(2, '0')}</span>
                <span style={styles.label}>HOURS</span>
            </div>
            <div style={styles.block}>
                <span style={styles.number}>:</span>
            </div>
            <div style={styles.block}>
                <span style={styles.number}>{timeLeft.minutes.toString().padStart(2, '0')}</span>
                <span style={styles.label}>MINS</span>
            </div>
        </div>
    );
}
