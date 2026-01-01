"use client";

import Link from 'next/link';
import styles from './Contact.module.scss';
import { FaInstagram, FaFacebookF, FaYoutube, FaLinkedinIn, FaXTwitter, FaPaperPlane } from "react-icons/fa6";

export default function Contact() {
    return (
        <footer id="contact" className={styles.footer}>

            {/* Dynamic Background Elements */}
            <div className={styles.gridBg}></div>
            <div className={styles.marqueeContainer}>
                <div className={styles.marqueeContent}>
                    IGNITIA 2K26 • UNLEASH THE FUTURE • IGNITIA 2K26 • UNLEASH THE FUTURE •
                </div>
                <div className={styles.marqueeContent}>
                    IGNITIA 2K26 • UNLEASH THE FUTURE • IGNITIA 2K26 • UNLEASH THE FUTURE •
                </div>
            </div>

            <div className={styles.container}>

                {/* Left Column: Brand & Socials */}
                <div className={styles.brandColumn}>
                    <div className={styles.logoContainer}>
                        <img src="/images/logo1.png" alt="Ignitia 2K26" className={styles.footerLogo} />
                    </div>
                    <p className={styles.brandTagline}>
                        The region&apos;s biggest techno-cultural fest. Experience the unexpected.
                    </p>

                    <div className={styles.socials}>
                        <Link href="#" className={styles.icon} aria-label="Instagram"><FaInstagram /></Link>
                        <Link href="#" className={styles.icon} aria-label="Facebook"><FaFacebookF /></Link>
                        <Link href="#" className={styles.icon} aria-label="YouTube"><FaYoutube /></Link>
                        <Link href="#" className={styles.icon} aria-label="LinkedIn"><FaLinkedinIn /></Link>
                        <Link href="#" className={styles.icon} aria-label="X (Twitter)"><FaXTwitter /></Link>
                    </div>
                </div>

                {/* Middle Column: Pages & Newsletter */}
                <div className={styles.centerColumn}>
                    <div className={styles.linksSection}>
                        <h3 className={styles.columnTitle}>EXPLORE</h3>
                        <div className={styles.linkList}>
                            <Link href="/">HOME</Link>
                            <Link href="/about">ABOUT</Link>
                            <Link href="/events">EVENTS</Link>
                            <Link href="/gallery">GALLERY</Link>
                            <Link href="/team">TEAM</Link>
                            <Link href="/sponsors">SPONSORS</Link>
                        </div>
                    </div>

                    <div className={styles.newsletterSection}>
                        <h3 className={styles.columnTitle}>STAY UPDATED</h3>
                        <div className={styles.inputGroup}>
                            <input type="email" placeholder="Enter your email" />
                            <button aria-label="Subscribe"><FaPaperPlane /></button>
                        </div>
                    </div>
                </div>

                {/* Right Column: Contact */}
                <div className={styles.contactColumn}>
                    <h3 className={styles.columnTitle}>CONTACT US</h3>
                    <div className={styles.contactInfo}>
                        <p>
                            <strong>PSIT Kanpur</strong><br />
                            Kanpur - Agra - Delhi National Highway (NH-19),<br />
                            Bhauti, Kanpur (UP),<br />
                            India - 209305
                        </p>
                        <a href="mailto:ignitia@psit.ac.in" className={styles.contactLink}>ignitia@psit.ac.in</a>
                        <a href="tel:+919000000000" className={styles.contactLink}>+91 90000 00000</a>
                    </div>
                </div>

            </div>

            <div className={styles.copyright}>
                &copy; 2026 Ignitia. All Rights Reserved. Designed by <span>Arpit Bajpai</span>.
            </div>
        </footer>
    );
}
