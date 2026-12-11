import { useState, useEffect } from 'react';
import MealCard from '../../components/layout/MealCard';
import BudgetTracker from "../../components/BudgetTracker";

const PAGE_SIZE = 12;

const DIETS = [
    "Gluten Free", "Vegetarian", "Lacto-Vegetarian", "Ovo-Vegetarian", 
    "Vegan", "Pescetarian", "Paleo", "Primal", "Low FODMAP", "Whole30",
];

async function fetchMeals(diet, offset) {
    const params = new URLSearchParams({
        apiKey: import.meta.env.VITE_SPOONACULAR_API_KEY,
        number: PAGE_SIZE,
        offset,
        addRecipeInformation: true,
        addRecipeNutrition: true,
});
if (diet) params.set("diet", diet);

const response = await fetch(
    `https://api.spoonacular.com/recipes/complexSearch?${params}`
);
if (!response.ok) throw new Error(`Request failed: ${response.status}`);
return response.json();
}

function BrowseMeals() {
    const [meals, setMeals] = useState ([]);
    const [total, setTotal] = useState(0);
    const [diet, setDiet] = useState("");
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        console.log("effect running diet =", diet);
        let cancelled = false;
        setLoading(true);
        setError(null);

        fetchMeals(diet, 0)
            .then((data) => {
                console.log("response:", data)
                if (cancelled) return;
                setMeals(data.results);
                setTotal(data.totalResults);
            })
            .catch((err) => !cancelled && setError(err.message))
            .finally(() => !cancelled && setLoading(false));
        
            return () => { cancelled = true; };
    }, [diet]);

    const handleLoadMore = async () => {
        setLoadingMore(true);
        try {
            const data = await fetchMeals(diet, meals.length); //passing how many meals we already have to offset so we get the next set of results
            setMeals((prev) => [...prev, ...data.results]);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoadingMore(false);
        }
};
    
    return (
        <div>
            <div className="page-top">
                <div>
                    <h1>Browse Meals</h1>
                    <p>Compare nutrition and cost at a glance, then save your favorites for the week.</p>
                </div>
                <BudgetTracker />
            </div>

            <div className="browse-filters">
                <label>
                    Diet
                    <select value={diet} onChange={(e) => setDiet(e.target.value)}>
                        <option value="">All meals</option>
                        {DIETS.map((d) => (
                            <option key={d} value={d}>{d}</option>
                        ))}
                    </select>
                </label>
                {!loading && (
                    <span className="browse-filters__count">
                        Showing {meals.length} of {total}
                    </span>
                )}
            </div>

            {error && <p>Something went wring: {error}</p>}
            {loading && <p>Loading meals...</p>}

            {!loading && meals.length === 0 && !error && (
                <p>No meals match that diet.</p>
            )}
            
            <div className="meal-grid">
                {meals.map((meal) => (
                    <MealCard key={meal.id} meal={meal} />
                ))}
            </div>

            {!loading && meals.length < total && (
                <button
                  type="button"
                  className="load-more"
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                >
                    {loadingMore ? "Loading..." : "Load more meals"}
                </button>
            )}
        </div>
    );
}

export default BrowseMeals;
