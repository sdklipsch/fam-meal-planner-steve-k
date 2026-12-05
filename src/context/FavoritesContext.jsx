import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext(null);
const STORAGE_KEY = "favorites";

// Storing only favorite meals into to keep local storeage small
function slim(meal) {
    return {
        id: meal.id,
        title: meal.title,
        image: meal.image,
        dishTypes: meal.dishTypes,
        readyInMinutes: meal.readyInMinutes,
        summary: meal.summary,
        pricePerServing: meal.pricePerServing,
        nutrition: {
            nutrients:
            meal.nutrition?.nutrients?.filter(
                (n) => n.name === "Calories" || n.name === "Protein"
            ) ?? [],
        },
    };
}

export function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    })

    useEffect(() => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {

        }
    }, [favorites]);

    const isFavorite = (id) => favorites.some((f) => f.id === id);

    const toggleFavorite = (meal) => {
        setFavorites((prev) =>
            prev.some((f) => f.id === meal.id)
                ? prev.filter((f) => f.id !== meal.id) : [...prev, slim(meal)]
        );
    };


    return (
        <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
            {children}
        </FavoritesContext.Provider>
    )

}

export function useFavorites() {
    const ctx = useContext(FavoritesContext);
    if (!ctx) throw new Error("useFavorites must be inside FavoritesProvider");
    return ctx;
}
