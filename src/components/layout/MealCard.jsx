function MealCard({ meal }) {
    const getNutrients = (name) => meal.nutrition?.nutrients.find((n) => n.name === name);

    const calories = getNutrients("Calories");
    const protein = getNutrients("Protein");

    return (
        <div className="meal-card">
            <img src={meal.image} alt={meal.title} />
            <h3>{meal.title}</h3>
            <p>{calories ? `${Math.round(calories.amount)} kcal` : "N/A"}</p>
            <p>{protein ? `${Math.round(protein.amount)} g` : "N/A"}</p>
            <p>${(meal.pricePerServing /100).toFixed(2)} / serving</p>
        </div>
    );
}

export default MealCard;