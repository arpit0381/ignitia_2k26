"use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Schedule.module.scss';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaTicketAlt, FaTimes, FaSearch } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

// Mock Data
const EVENTS_DATA = [
    {
        id: 1,
        title: "Drone Dynamics",
        subtitle: "Elevating the Ordinary",
        category: "Technical",
        date: "28th March",
        time: "10:00 AM - 12:00 PM",
        venue: "Girls Open Gym",
        coordinator: "Swarnim Shukla",
        price: "₹1",
        img: "/images/th1.png",
        desc: "This event aims to introduce participants to the fascinating world of drones, covering their components, working principles, and various applications."
    },
    {
        id: 2,
        title: "Mind Meld Challenge",
        subtitle: "Battle of Brilliance",
        category: "Technical",
        date: "28th March",
        time: "10:30 AM - 12:30 PM",
        venue: "P-31, P-32",
        coordinator: "Bhawani Shankar",
        price: "₹150",
        img: "/images/th2.jpg",
        desc: "Test your mental mettle in this ultimate quiz and puzzle challenge. Only the sharpest minds will survive."
    },
    {
        id: 3,
        title: "Stock Market Sim",
        subtitle: "Buy the future",
        category: "Management",
        date: "28th March",
        time: "12:00 PM - 02:00 PM",
        venue: "Lab 204, 205 (CHE)",
        coordinator: "Divyansh Chaurasia",
        price: "₹149",
        img: "/images/th3.jpg",
        desc: "Experience the thrill of the trading floor without the risk. Buy, sell, and trade your way to the top of the leaderboard."
    },
    {
        id: 4,
        title: "Launchpad 2K25",
        subtitle: "Startup Showdown",
        category: "Business",
        date: "28th March",
        time: "11:45 AM - 01:45 PM",
        venue: "E-14",
        coordinator: "Laksh Chandel",
        price: "₹149",
        img: "/images/th4.jpg",
        desc: "Pitch your startup idea to a panel of investors and experts. Win funding and mentorship for your dream project."
    },
    {
        id: 5,
        title: "Code Wars",
        subtitle: "Algorithmic Battle",
        category: "Technical",
        date: "29th March",
        time: "09:00 AM - 12:00 PM",
        venue: "Main Lab",
        coordinator: "Rahul Verma",
        price: "₹100",
        img: "/images/th2.jpg",
        desc: "Competitive coding at its finest. Solve complex algorithmic problems against the clock."
    },
    {
        id: 6,
        title: "Robo Soccer",
        subtitle: "Bot Sports",
        category: "Technical",
        date: "25th March",
        time: "02:00 PM - 05:00 PM",
        venue: "Basketball Court",
        coordinator: "Aditya Singh",
        price: "₹200",
        img: "/images/th1.png",
        desc: "Build manual bots and compete in a high-octane soccer match. May the best bot win!"
    }
];

const TABS = ["All", "25th March", "28th March", "29th March"];

export default function Schedule() {
    const [activeTab, setActiveTab] = useState("All");
    const [search, setSearch] = useState("");
    const [selectedEvent, setSelectedEvent] = useState<typeof EVENTS_DATA[0] | null>(null);

    const sectionRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const modalRef = useRef<HTMLDivElement>(null);

    // Filter Logic
    const filteredEvents = EVENTS_DATA.filter(event => {
        const matchesTab = activeTab === "All" || event.date === activeTab;
        const matchesSearch = event.title.toLowerCase().includes(search.toLowerCase());
        return matchesTab && matchesSearch;
    });

    // Grid Animation on change
    useEffect(() => {
        if (!gridRef.current) return;
        const ctx = gsap.context(() => {
            gsap.fromTo(gridRef.current!.children,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.5,
                    stagger: 0.1,
                    ease: "power2.out",
                    overwrite: "auto"
                }
            );
        }, gridRef);
        return () => ctx.revert();
    }, [activeTab, search]);

    // Modal Animation
    useEffect(() => {
        if (selectedEvent && modalRef.current) {
            gsap.to(modalRef.current, { opacity: 1, duration: 0.3, pointerEvents: 'all' });
            gsap.fromTo(modalRef.current.querySelector(`.${styles.modal}`),
                { scale: 0.8, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }
            );
        } else if (modalRef.current) {
            gsap.to(modalRef.current, { opacity: 0, duration: 0.3, pointerEvents: 'none' });
        }
    }, [selectedEvent]);

    return (
        <section ref={sectionRef} className={styles.scheduleSection}>
            <div className={styles.bgGrid}></div>

            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Explore <span>Events</span></h2>
                    <p className={styles.subtitle}>Discover the future of competition and innovation.</p>
                </div>

                <div className={styles.controls}>
                    <div className={styles.searchBar}>
                        <input
                            type="text"
                            placeholder="Search events..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className={styles.tabs}>
                        {TABS.map(tab => (
                            <button
                                key={tab}
                                className={`${styles.tab} ${activeTab === tab ? styles.active : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                <div ref={gridRef} className={styles.grid}>
                    {filteredEvents.map((event) => (
                        <div
                            key={event.id}
                            className={styles.card}
                            onClick={() => setSelectedEvent(event)}
                        >
                            <div className={styles.imageWrapper}>
                                <img src={event.img} alt={event.title} className={styles.cardImg} />
                            </div>
                            <div className={styles.cardContent}>
                                <h3 className={styles.cardTitle}>{event.title}</h3>
                                <div className={styles.cardInfo}>
                                    <span><FaCalendarAlt color="#D4AF37" /> {event.date}</span>
                                    <span><FaClock color="#D4AF37" /> {event.time.split('-')[0]}</span>
                                </div>
                                <div className={styles.priceRow}>
                                    <span className={styles.price}>{event.price}</span>
                                    <div className={styles.iconBtn}>
                                        <FaTicketAlt />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            <div ref={modalRef} className={styles.modalOverlay}>
                {selectedEvent && (
                    <div className={styles.modal}>
                        <button className={styles.closeBtn} onClick={() => setSelectedEvent(null)}>
                            <FaTimes />
                        </button>

                        <div className={styles.modalImgCol}>
                            <img src={selectedEvent.img} alt={selectedEvent.title} />
                        </div>

                        <div className={styles.modalContent}>
                            <h2>{selectedEvent.title}</h2>
                            <p>{selectedEvent.desc}</p>

                            <div className={styles.infoGrid}>
                                <div className={styles.infoItem}>
                                    <label><FaCalendarAlt /> Date</label>
                                    <span>{selectedEvent.date}</span>
                                </div>
                                <div className={styles.infoItem}>
                                    <label><FaClock /> Time</label>
                                    <span>{selectedEvent.time}</span>
                                </div>
                                <div className={styles.infoItem}>
                                    <label><FaMapMarkerAlt /> Venue</label>
                                    <span>{selectedEvent.venue}</span>
                                </div>
                                <div className={styles.infoItem}>
                                    <label>Coordinator</label>
                                    <span>{selectedEvent.coordinator}</span>
                                </div>
                            </div>

                            <button className={styles.regBtn}>REGISTER NOW &mdash; {selectedEvent.price}</button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
