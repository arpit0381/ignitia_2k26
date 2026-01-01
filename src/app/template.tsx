"use client";

import PageTransitionGate from "@/components/Transitions/PageTransitionGate";
import { useEffect, useState } from "react";

export default function Template({ children }: { children: React.ReactNode }) {
    // Only render transition after initial mount to avoid conflict with Preloader?
    // actually Preloader is in layout, so it sits on top. Template is inside layout.
    // The preloader might hide this transition on first load, which is fine.

    return (
        <>
            <PageTransitionGate />
            {children}
        </>
    );
}
