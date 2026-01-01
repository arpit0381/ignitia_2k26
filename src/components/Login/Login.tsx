"use client";

import styles from './Login.module.scss';
import Link from 'next/link';

export default function Login() {
    return (
        <section className={styles.loginSection}>
            {/* Background Animation or Image */}
            <div className={styles.bgVideo} style={{ backgroundImage: 'radial-gradient(circle, #222 0%, #000 100%)' }}></div>

            <div className={styles.loginCard}>
                <h2 className={styles.title}>System Access</h2>

                <form onSubmit={(e) => e.preventDefault()}>
                    <div className={styles.inputGroup}>
                        <label>USER ID / EMAIL</label>
                        <input type="text" placeholder="Enter your ID" />
                    </div>

                    <div className={styles.inputGroup}>
                        <label>ACCESS KEY</label>
                        <input type="password" placeholder="••••••••" />
                    </div>

                    <button type="submit" className={styles.submitBtn}>INITIATE LINK</button>
                </form>

                <div className={styles.footer}>
                    New Recruit? <Link href="/register">Register Protocol</Link>
                </div>
            </div>
        </section>
    );
}
