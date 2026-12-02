"use client";

import { useEffect, useState } from "react";
import Profile from "@/components/Profile";

export default function ProfilePage() {
  const [xp, setXp] = useState(0);
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("designquest-progress");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.xp === "number") setXp(parsed.xp);
        if (Array.isArray(parsed.completed)) setCompleted(parsed.completed);
      }
    } catch (err) {
      console.error("Failed to load progress on profile page:", err);
    }
  }, []);

  return <Profile xp={xp} completed={completed} />;
}