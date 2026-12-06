import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { ArrowLeft, Clock, Flame, Salad, Receipt, Heart } from "lucide-react"
import { useFavorites } from "../../context/FavoritesContext";
import { useProfile } from "../../context/ProfileContext";
import { recommendedServings } from "../../utils/nutrition"

const params = new URLSearchParams({
    apiKey: import.meta.env.VITE_SPOONACULAR_API_KEY,
    includeNutrition: true,
});

function RecipeDetail() {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchRecipe() {
            try {
            const response = await fetch(
                `https://api.spoonacular.com/recipes/${id}/information?${params}`
            );
            if (!response.ok) throw new Error(`Request failed: ${response.status}`);
            setRecipe(await response.json());
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchRecipe();
    }, [id]);

    const { isFavorite, toggleFavorite } = useFavorites();
    const  { targets } = useProfile();

    if (loading) return <p>Loading recipe...</p>;
    if (error) return <p>Something went wrong: {error}</p>

    const favorited = isFavorite(recipe.id)

    const getNutrient = (name) =>
        recipe.nutrition?.nutrients.find((n) => n.name === name);

    const calories = getNutrient("Calories");
    const protein = getNutrient("Protein");
    const category = recipe.dishTypes?.[0];
    const tags = recipe.diets?.slice(0, 2) ?? [];
    const steps = recipe.analyzedInstructions?.[0]?.steps ?? [];

    // Calculate the Servings, Calories and Protein

    const servings = targets
      ? recommendedServings(calories?.amount, targets.mealCalories)
      : recipe.servings;
    
    const scale = servings / recipe.servings;

    const protionCalories = calories ? Math.round(calories.amount * servings) : null;
    const protionProtein = protein ? Math.round(protein.amount * servings) : null;

    const stats = [
        { icon: <Clock size={16} />, value: `${recipe.readyInMinutes} min`, label: "Total"},
        { icon: <Flame size={16} />, value: calories ? Math.round(calories.amount) : "-", label: "kcal"},
        { icon: <Salad size={16} />, value: protein ? `${Math.round(protein.amount)}g` : "-", label: "Protein"},
        { icon: <Receipt size={16} />, value: `$${(recipe.pricePerServing / 100).toFixed(2)}`, label: "Serving"},
    ]

    return (
        <div className="recipe-page">
            <Link to="/browsemeals" className="recipe-back">
                <ArrowLeft size={16} /> Back to meals
            </Link>

            <section className="recipe-hero">
                <div className="recipe-hero__media">
                    <img src={recipe.image} alt={recipe.title} />
                    {category && <span className="recipe-hero__pill">{category}</span>}
                    <div className="recipe-hero__tags">
                        {tags.map((t) => (
                            <span key={t}>{t}</span>
                        ))}
                    </div>
                </div>

                <div className="recipe-hero__info">
                    <p className="recipe-eyebrow">Tonight's good decision</p>
                    <h1>{recipe.title}</h1>
                    
                    <div className="recipe-stats">
                        {stats.map((s) => (
                            <div key={s.label} className="recipe-stat">
                                {s.icon}
                                <strong>{s.value}</strong>
                                <span>{s.label}</span>
                            </div>
                        ))}
                    </div>

                    <button 
                        className={`recipe-save ${favorited ? "is-saved" : ""}`}
                        onClick={() => toggleFavorite(recipe)}
                    >
                        <Heart size={18} fill={favorited? "currentColor" : "none"} /> 
                        {favorited ? "Save to favorites" : "Save to favorites"}
                    </button>
                </div>
            </section>

            <div className="recipe-columns">
                <section className="recipe-card recipe-card--ingredients">
                    <p className="recipe-eyebrow recipe-eyebrow-accent">Ingredients</p>
                    <div className="recipe-card__head">
                        <h2>What you'll need</h2>
                        <span>{targets ? `${servings} servings for you`: `${recipe.servings} servings`}</span>
                    </div>
                    <ul className="ingredient-list">
                        {recipe.extendedIngredients.map((ing, i) => (
                            <li key={`${ing.id}-${i}`}>
                                <span className="ingrident-list__name">{ing.name}</span>
                                <span className="ingredient-list__amount">{Math.round(ing.amount * scale * 100) / 100} {ing.unit}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="recipe-card recipe-card--method">
                    <p className="recipe-eyebrow recipe-eyebrow-accent">Method</p>
                    <div className="recipe-card__head">
                        <h2>Make it happen</h2>
                    </div>
                    {steps.length === 0 ? (
                        <p className="step-list__empty">No instructions available for this recipe.</p>
                    ) : (
                        <ol className="step-list">
                            {steps.map((s) => (
                                <li key={s.number}>
                                    <span className="step-list__num">{s.number}</span>
                                    <p>{s.step}</p>
                                </li>
                            ))}
                        </ol>
                    )}
                </section>
            </div>
        </div>
    );
}

export default RecipeDetail;