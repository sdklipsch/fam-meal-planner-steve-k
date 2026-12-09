import { Link } from "react-router";
import { useFavorites } from "../context/FavoritesContext";
import MealCard from "../components/layout/MealCard";
import BudgetTracker from "../components/BudgetTracker"

function Favorites() {
    const { favorites } = useFavorites();

    return (
        <div>
            <div className="page-top">
                <div>
                    <h1>Your favorites</h1>
                </div>
                <BudgetTracker />
            </div>
                {favorites.length === 0 ? (
                    <p>
                        You haven't favorited any meals yet.{" "}
                        <Link to="/browsemeals">Browse meals</Link>
                    </p>
                ): (
                    <div className="meal-grid">
                        {favorites.map((meal) => (
                            <MealCard key={meal.id} meal={meal} />
                        ))}
                    </div>
                )}
        </div>
    );
}

export default Favorites;