import { createContext, useContext, useEffect, useState } from "react";

const PlanContext = createContext(null);
const STORAGE_KEY = "weeklyPlan";

export function PlanProvider({ children }) {
    const [plan, setPlan] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : {};
        } catch {
            return {};
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
        } catch (err) {
            console.error(err);
        }
    }, [plan]);

    const setMeal = (key, meal) => {
        setPlan((prev) => {
            const next = { ...prev };
            if (meal) next[key] = meal;
            else delete next[key];
            return next;
        });
    };

    const clearPlan = () => setPlan({});

    return (
        <PlanContext.Provider value={{ plan, setMeal, clearPlan }}>
            {children}
        </PlanContext.Provider>
    );
}

export function usePlan() {
    const ctx = useContext(PlanContext);
    if (!ctx) throw new Error("usePlan must be inside PlanProvider");
    return ctx;
}