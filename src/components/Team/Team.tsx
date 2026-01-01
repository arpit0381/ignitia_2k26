"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Team.module.scss';
import { FaLinkedinIn, FaGithub, FaInstagram } from "react-icons/fa6";
import Link from 'next/link';

// Mock Data
const coreTeam = [
    { name: 'Alex Rivera', role: 'Fest Coordinator' },
    { name: 'Sarah Chen', role: 'Creative Head' },
    { name: 'Mike Ross', role: 'Logistics Head' },
    { name: 'Jessica Lee', role: 'Public Relations' },
    { name: 'David Smith', role: 'Sponsorship Lead' },
    { name: 'Maya Patel', role: 'Events Head' },
];

const devTeam = [
    { name: 'David Kim', role: 'Full Stack Lead' },
    { name: 'Emily White', role: 'UI/UX Designer' },
    { name: 'Chris Green', role: 'Frontend Dev' },
    { name: 'Sam Wilson', role: 'Backend Dev' },
    { name: 'Nina Ray', role: '3D Artist' },
    { name: 'Jack Black', role: 'DevOps' },
];

export default function Team() {
    // Default to 'devs' so Developers show first
    const [activeTab, setActiveTab] = useState<'core' | 'devs'>('devs');

    return (
        <section className={styles.teamSection}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>The <span>Force</span></h2>
                    <p className={styles.subtitle}>
                        Meet the visionaries and creators behind Ignitia 2K26.
                        Driven by passion, united by code.
                    </p>
                </div>

                {/* Cyber Tab Switcher - Developers First */}
                <div className={styles.tabContainer}>
                    <button
                        className={`${styles.tabButton} ${activeTab === 'devs' ? styles.active : ''}`}
                        onClick={() => setActiveTab('devs')}
                    >
                        Developers
                    </button>
                    <button
                        className={`${styles.tabButton} ${activeTab === 'core' ? styles.active : ''}`}
                        onClick={() => setActiveTab('core')}
                    >
                        Core Committee
                    </button>
                </div>

                {/* Content Area with Animation */}
                <AnimatePresence mode="wait">
                    {activeTab === 'core' ? (
                        <motion.div
                            key="core"
                            initial={{ opacity: 0, x: 20 }} // Slide in from right if core selected
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className={styles.grid}
                        >
                            {coreTeam.map((member, i) => (
                                <MemberCard key={i} member={member} type="core" />
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="devs"
                            initial={{ opacity: 0, x: -20 }} // Slide in from left if devs selected
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3 }}
                            className={styles.grid}
                        >
                            {devTeam.map((member, i) => (
                                <MemberCard key={i} member={member} type="dev" />
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}

function MemberCard({ member, type }: { member: any, type: string }) {
    return (
        <div className={styles.memberCard}>
            <div className={styles.avatar}>
                <div style={{
                    width: '100%',
                    height: '100%',
                    background: type === 'core'
                        ? 'linear-gradient(135deg, #444, #111)'
                        : 'linear-gradient(135deg, #220044, #000)'
                }}></div>
            </div>
            <h3 className={styles.name}>{member.name}</h3>
            <p className={styles.role}>{member.role}</p>

            <div className={styles.socials}>
                {type === 'dev' && <Link href="#"><FaGithub /></Link>}
                <Link href="#"><FaLinkedinIn /></Link>
                {type === 'core' && <Link href="#"><FaInstagram /></Link>}
            </div>
        </div>
    );
}
