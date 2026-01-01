"use client";

// import { ReactLenis } from '@studio-freight/react-lenis';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
    // Returning native scroll to eliminate lag/conflict with GSAP
    return (
        <>
            {children}
        </>
    );
}
