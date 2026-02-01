"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Map = dynamic(() => import("./components/Map"), { ssr: false });

// simple in-memory cache (MVP)
const cache = {};

export default function HomePage() {
  const [address, setAddress] = useState("");
  const [position, setPosition] = useState([18.5204, 73.8567]); // default Pune
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isLocating, setIsLocating] = useState(true);

  // 📍 Get current location with loader
  useEffect(() => {
    console.log("Geolocation available:", "geolocation" in navigator);

    if (!navigator.geolocation) {
      console.log("Geolocation not supported");
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        console.log("LOCATION:", pos.coords);

        setPosition([
          pos.coords.latitude,
          pos.coords.longitude,
        ]);
        setIsLocating(false);
      },
      (err) => {
        console.log("GEO ERROR:", err.code, err.message);
        setIsLocating(false); // fallback to default Pune
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  }, []);

  const searchAddress = async () => {
    if (!address) return;

    const key = address.toLowerCase().trim();

    // ✅ cache hit
    if (cache[key]) {
      setPosition(cache[key].position);
      setDetails(cache[key].details);
      return;
    }

    setLoading(true);

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${address}, Maharashtra, India`
    );
    const data = await res.json();

    if (data.length > 0) {
      const lat = parseFloat(data[0].lat);
      const lon = parseFloat(data[0].lon);

      const parts = data[0].display_name.split(",");

      const parsedDetails = {
        street: parts[0] || "N/A",
        city: parts[2] || "N/A",
        state: parts[3] || "N/A",
      };

      cache[key] = {
        position: [lat, lon],
        details: parsedDetails,
      };

      setPosition([lat, lon]);
      setDetails(parsedDetails);
    }

    setLoading(false);
  };

  return (
    <main className="p-4 space-y-4">
      <h1 className="text-xl font-bold">Address Lookup</h1>

      {isLocating && (
        <div className="text-sm text-gray-500">
          📍 Detecting your current location…
        </div>
      )}

      <div className="flex gap-2">
        <input
          className="border p-2 flex-1"
          placeholder="Enter address (India, Maharashtra)"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <button
          onClick={searchAddress}
          className="bg-black text-white px-4"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {details && (
        <div className="text-sm text-gray-600">
          <div><b>Street:</b> {details.street}</div>
          <div><b>City:</b> {details.city}</div>
          <div><b>State:</b> {details.state}</div>
        </div>
      )}

      {isLocating ? (
        <div className="h-[400px] flex items-center justify-center border">
          <div className="text-gray-600">
            Loading map with your location…
          </div>
        </div>
      ) : (
        <Map position={position} />
      )}
    </main>
  );
}
