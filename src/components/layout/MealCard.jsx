import { Link } from "react-router";
import { Clock, ArrowUpRight, Heart } from "lucide-react";
import { useFavorites } from "../../context/FavoritesContext";

function MealCard({ meal }) {
    const getNutrients = (name) => meal.nutrition?.nutrients.find((n) => n.name === name);

    const calories = getNutrients("Calories");
    const protein = getNutrients("Protein");
    const category = meal.dishTypes?.[0];

    const { isFavorite, toggleFavorite } = useFavorites();
    const favorited = isFavorite(meal.id);

    const handleFavorite = (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(meal);
    };

    return (
        <Link to={`/recipe/${meal.id}`} className="meal-card">
            <div className="meal-card__media">
                <img src={meal.image} alt={meal.title} />
                {category && <span className="meal-card__pill">{category}</span>}
                <button type="button" 
                    className={`meal-card__fav ${favorited ? "is-active" : ""}`} 
                    onClick={handleFavorite}
                    aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
                    aria-pressed={favorited}
                >
                    <Heart size={18} fill={favorited ? "currentColor" : "none"} />
                </button>
                <span className="meal-card__time">
                    <Clock size={12} /> {meal.readyInMinutes} min
                </span>
                
            </div>

            <div className="meal-card__body">
                <div className="meal-card__heading">
                    <h3>{meal.title}</h3>
                    <span className="meal-card__arrow"><ArrowUpRight size={16} /></span>
                </div>

                <div className="meal-card__footer">
                    <div className="meal-card__stats">
                        <div>
                            <strong>{calories ?  Math.round(calories.amount) : "-"}</strong> 
                            <span>kcal</span>
                        </div>
                        <div>
                            <strong>{protein ? `${Math.round(protein.amount)} g` : "-"}</strong>
                            <span>protein</span>
                        </div>
                    </div>
                    <div className="meal-card__price">
                        <strong>${(meal.pricePerServing /100).toFixed(2)}</strong>
                        <span>per serving</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}

export default MealCard;