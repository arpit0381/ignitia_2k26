"use client";

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { FaUser, FaUniversity, FaLock, FaCheck } from 'react-icons/fa';
import styles from './RegisterForm.module.scss';
import Link from 'next/link';

const STEPS = [
    { id: 1, title: "Identity", icon: <FaUser /> },
    { id: 2, title: "Affiliation", icon: <FaUniversity /> },
    { id: 3, title: "Security", icon: <FaLock /> }
];

export default function RegisterForm() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        college: '',
        course: '',
        year: '1st',
        password: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const formRef = useRef<HTMLDivElement>(null);

    // Animation on Step Change
    useEffect(() => {
        if (formRef.current) {
            gsap.fromTo(formRef.current,
                { x: 50, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
            );
        }
    }, [currentStep]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleNext = () => {
        if (currentStep < 3) setCurrentStep(curr => curr + 1);
        else handleSubmit();
    };

    const handleBack = () => {
        if (currentStep > 1) setCurrentStep(curr => curr - 1);
    };

    const handleSubmit = () => {
        // API Logic here
        setTimeout(() => setIsSubmitted(true), 1000);
    };

    if (isSubmitted) {
        return (
            <section className={styles.registerSection}>
                <div className={styles.container} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                    <div style={{ fontSize: '4rem', color: '#D4AF37', marginBottom: '1rem' }}><FaCheck /></div>
                    <h2 className={styles.stepTitle}>Registration Complete</h2>
                    <p className={styles.stepDesc}>Your Digital ID has been generated. Check your email for the access key.</p>
                    <Link href="/login" className={styles.nextBtn} style={{ textDecoration: 'none' }}>Proceed to Login</Link>
                </div>
            </section>
        );
    }

    return (
        <section className={styles.registerSection}>
            <div className={styles.bgGrid}></div>

            <div className={styles.container}>
                {/* Left: Live ID Preview */}
                <div className={styles.previewSide}>
                    <div className={styles.previewTitle}>Live ID Preview</div>
                    <div className={styles.idCard}>
                        <div className={styles.cardHeader}>
                            <span>IGN-2026</span>
                            <span>OFFICIAL PASS</span>
                        </div>

                        <div className={styles.avatarPlaceholder}>
                            <FaUser />
                        </div>

                        <div className={styles.cardName}>
                            {formData.fullName || "YOUR NAME"}
                        </div>

                        <div className={styles.cardRole}>
                            {formData.course || "PARTICIPANT"}
                        </div>

                        <div className={styles.cardDetails}>
                            <div><label>ID</label> <span>0000-00</span></div>
                            <div><label>COLLEGE</label> <span>{formData.college || "---"}</span></div>
                            <div><label>YEAR</label> <span>{formData.year}</span></div>
                        </div>

                        <div className={styles.cardFooter}>
                            <div className={styles.barcode}></div>
                        </div>
                    </div>
                </div>

                {/* Right: Form */}
                <div className={styles.formSide}>
                    {/* Steps Progress */}
                    <div className={styles.steps}>
                        {STEPS.map((step, idx) => (
                            <div
                                key={step.id}
                                className={`${styles.stepDot} ${currentStep === step.id ? styles.active : ''} ${currentStep > step.id ? styles.completed : ''}`}
                            >
                                {currentStep > step.id ? <FaCheck /> : step.icon}
                            </div>
                        ))}
                        {/* Spacers handled by flex margin-right auto */}
                    </div>

                    <div ref={formRef} className={styles.formStep}>
                        {currentStep === 1 && (
                            <>
                                <h2 className={styles.stepTitle}>Identity Protocol</h2>
                                <p className={styles.stepDesc}>Initialize your digital footprint.</p>

                                <div className={styles.formGrid}>
                                    <div className={styles.inputGroup}>
                                        <label>FULL NAME</label>
                                        <input name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Enter your full name" />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>EMAIL ADDRESS</label>
                                        <input name="email" value={formData.email} onChange={handleChange} placeholder="name@example.com" />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>MOBILE NUMBER</label>
                                        <input name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
                                    </div>
                                </div>
                            </>
                        )}

                        {currentStep === 2 && (
                            <>
                                <h2 className={styles.stepTitle}>Affiliation</h2>
                                <p className={styles.stepDesc}>Link your academic credentials.</p>

                                <div className={styles.formGrid}>
                                    <div className={styles.inputGroup}>
                                        <label>COLLEGE / UNIVERSITY</label>
                                        <input name="college" value={formData.college} onChange={handleChange} placeholder="Institute Name" />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>COURSE / DEPT</label>
                                        <input name="course" value={formData.course} onChange={handleChange} placeholder="e.g. B.Tech CSE" />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>YEAR</label>
                                        <select name="year" value={formData.year} onChange={handleChange}>
                                            <option value="1st">1st Year</option>
                                            <option value="2nd">2nd Year</option>
                                            <option value="3rd">3rd Year</option>
                                            <option value="4th">4th Year</option>
                                        </select>
                                    </div>
                                </div>
                            </>
                        )}

                        {currentStep === 3 && (
                            <>
                                <h2 className={styles.stepTitle}>Security</h2>
                                <p className={styles.stepDesc}>Secure your channel.</p>

                                <div className={styles.formGrid}>
                                    <div className={styles.inputGroup}>
                                        <label>PASSWORD</label>
                                        <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>CONFIRM PASSWORD</label>
                                        <input type="password" placeholder="••••••••" />
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Buttons */}
                        <div className={styles.btnRow}>
                            {currentStep > 1 && (
                                <button className={styles.prevBtn} onClick={handleBack}>BACK</button>
                            )}
                            <button className={styles.nextBtn} onClick={handleNext}>
                                {currentStep === 3 ? 'GENERATE ID' : 'CONTINUE'}
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
