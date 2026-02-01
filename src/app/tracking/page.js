"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Dynamically import Map to avoid SSR issues
const Map = dynamic(() => import("../components/Map"), {
    ssr: false,
});

export default function TrackingPage() {
    const [position, setPosition] = useState([18.5204, 73.8567]); // default Pune
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Poll backend every 2 seconds for live location
        const interval = setInterval(async () => {
            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_BACKEND_URL}/agent-location`
                );
                const data = await res.json();

                setPosition([data.lat, data.lng]);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch agent location", error);
            }
        }, 2000);

        // cleanup
        return () => clearInterval(interval);
    }, []);

    return (
        <main className="p-4 space-y-4">
            <h1 className="text-xl font-bold">
                Live Delivery Agent Tracking
            </h1>

            {loading ? (
                <div className="h-[400px] flex items-center justify-center border">
                    🚚 Tracking delivery agent...
                </div>
            ) : (
                <Map position={position} />
            )}
        </main>
    );
}
