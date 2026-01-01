"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.scss';
import { FaBars, FaTimes } from 'react-icons/fa';

const NAV_ITEMS = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Events', href: '/events' },
    { name: 'Sponsors', href: '/sponsors' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Team', href: '/team' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>

            {/* Logo Area */}
            <Link href="/" className={styles.logo}>
                <img src="/images/icon.png" alt="Ignitia Logo" />
                <span>IGNITIA <strong>26</strong></span>
            </Link>

            {/* Desktop Links */}
            <div className={styles.navLinks}>
                {NAV_ITEMS.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className={`${styles.navItem} ${pathname === item.href ? styles.active : ''}`}
                    >
                        {item.name}
                    </Link>
                ))}
                {/* Contact often separate or end of list */}
            </div>

            {/* Right Side: Login & Mobile Toggle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>

                <Link href="/login">
                    <button className={styles.loginBtn}>Login</button>
                </Link>

                <div className={styles.mobileMenuBtn} onClick={() => setMobileOpen(!mobileOpen)}>
                    {mobileOpen ? <FaTimes /> : <FaBars />}
                </div>
            </div>

            {/* Mobile Dropdown */}
            {mobileOpen && (
                <div className={styles.mobileDropdown}>
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={styles.navItem}
                            onClick={() => setMobileOpen(false)}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
            )}

        </nav>
    );
}
