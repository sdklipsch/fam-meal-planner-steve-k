import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { calculateTargets } from "../utils/nutrition";

const ProfileContext = createContext(null);
const STORAGE_KEY = "profile";

export function ProfileProvider({ children }) {
    const [profile, setProfile] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });

    useEffect(() => {
        try {
            if (profile) localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
        } catch (err) {
            console.error(err);
        }
    }, [profile]);

    // recalcutate targets when profile changes
    const targets = useMemo(() => (profile ? calculateTargets(profile) : null), [profile]);

    return (
        <ProfileContext.Provider value={{ profile, setProfile, targets }}>
            {children}
        </ProfileContext.Provider>
    );
}

export function useProfile() {
    const ctx = useContext(ProfileContext);
    if (!ctx) throw new Error("useProfile must be inside ProfileProvider");
    return ctx;
}