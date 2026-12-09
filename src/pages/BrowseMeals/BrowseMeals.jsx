import { useState, useEffect } from 'react';
import MealCard from '../../components/layout/MealCard';
import BudgetTracker from "../../components/BudgetTracker";

const params = new URLSearchParams({
    apiKey: import.meta.env.VITE_SPOONACULAR_API_KEY,
    number: 12,
    addRecipeInformation: true,
    addRecipeNutrition: true,
});

function BrowseMeals() {
    const [meals, setMeals] = useState ([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMeals = async () => {
            try {
            const response = await fetch(
                `https://api.spoonacular.com/recipes/complexSearch?${params}`
            );
            if (!response.ok) throw new Error(`Request failed: ${response.status}`)

            const data = await response.json();
            setMeals(data.results);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        
        fetchMeals();
    }, []);

    if (loading) return <p>Loading meals...</p>;
    if (error) return <p>Something went wrong: {error}</p>
    
    return (
        <div>
            <div className="page-top">
                <div>
                    <h1>Browse Meals</h1>
                    <p>Compare nutrition and cost at a glance, then save your favorites for the week.</p>
                </div>
                <BudgetTracker />
            </div>
            
            <div className="meal-grid">
                {meals.map((meal) => (
                    <MealCard key={meal.id} meal={meal} />
                ))}
            </div>
        </div>
    );
}

export default BrowseMeals;
