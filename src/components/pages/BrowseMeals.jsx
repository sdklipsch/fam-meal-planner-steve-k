import { useState, useEffect } from 'react';

const apiKey = import.meta.env.VITE_SPOONACULAR_API_KEY;

function BrowseMeals() {
    const [meals, setMeals] = useState ([]);

    useEffect(() => {
        const fetchMeals = async () => {
            const response = await fetch(
                `https://api.spoonacular.com/recipes/complexSearch?apiKey=${apiKey}&number=2`
            );

            const data = await response.json();

            setMeals(data.results);
        };

        fetchMeals();
    }, []);
    
    return (
        <div>
            <h1>Browse Meals</h1>

            <div className="meal-grid">
                {meals.map((meal) => (
                    <div key={meal.id}>
                        <img src={meal.image} alt={meal.title} />
                        <h3>{meal.title}</h3>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default BrowseMeals;
