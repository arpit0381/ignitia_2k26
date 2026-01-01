"use client";

import { useState, useRef, useEffect } from 'react';
import styles from './MusicPlayer.module.scss';

export default function MusicPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const hasInteractedRef = useRef(false);

    const togglePlay = () => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch(e => console.log("Manual playback failed:", e));
        }
        setIsPlaying(!isPlaying);
    };

    const tryPlay = async () => {
        if (!audioRef.current || isPlaying) return;

        try {
            await audioRef.current.play();
            setIsPlaying(true);
        } catch (error) {
            console.log("Autoplay blocked. Waiting for interaction.");
            // If blocked, we rely on the global click listener
        }
    };

    useEffect(() => {
        // Initialize Audio
        audioRef.current = new Audio('/audio/song.mp3');
        audioRef.current.loop = true;
        audioRef.current.volume = 0.5;

        // Attempt immediate autoplay
        tryPlay();

        // Fallback: Play on first interaction if blocked
        const handleInteraction = () => {
            if (hasInteractedRef.current) return;
            hasInteractedRef.current = true;

            // If not yet playing, play now
            if (audioRef.current && audioRef.current.paused) {
                audioRef.current.play()
                    .then(() => setIsPlaying(true))
                    .catch(e => console.log("Interaction playback failed:", e));
            }
        };

        window.addEventListener('click', handleInteraction);
        window.addEventListener('keydown', handleInteraction);
        window.addEventListener('touchstart', handleInteraction);

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
            window.removeEventListener('click', handleInteraction);
            window.removeEventListener('keydown', handleInteraction);
            window.removeEventListener('touchstart', handleInteraction);
        }
    }, []);

    return (
        <div className={styles.playerWrapper}>
            <button
                className={`${styles.muteBtn} ${!isPlaying ? styles.paused : ''}`}
                onClick={togglePlay}
                aria-label="Toggle Music"
            >
                <div className={styles.equalizer}>
                    <div className={styles.bar}></div>
                    <div className={styles.bar}></div>
                    <div className={styles.bar}></div>
                    <div className={styles.bar}></div>
                </div>
            </button>
            <span className={styles.label}>
                {isPlaying ? "SOUND ON" : "Click to Play"}
            </span>
        </div>
    );
}
