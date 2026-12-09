import { Link } from "react-router";
import { useFavorites } from "../context/FavoritesContext";
import { usePlan } from "../context/PlanContext";
import { DAYS, SLOTS, slotKey } from "../utils/planner";
import BudgetTracker from "../components/BudgetTracker";

function PlanSlot({ label, value, favorites, onChange }) {
    // keep a meal selectable even if it is unfavorited later so the slot isn't broken
    const options = 
      value && !favorites.some((f) => f.id === value.id)
      ? [value, ...favorites]
      : favorites;

    const handleChange = (e) => {
        const id = Number(e.target.value);
        onChange(options.find((m) => m.id === id) ?? null);
    };

    return (
        <div className={`plan-slot ${value ? "is-filled" : ""}`}>
            <label>
                <span className="plan-slot__label">{label}</span>
                <select value={value?.id ?? ""} onChange={handleChange}>
                    <option value="">Choose a meal...</option>
                    {options.map((m) => (
                        <option key={m.id} value={m.id}>{m.title}</option>
                     ))}
                </select>
            </label>

            {value && (
                <Link to={`/recipe/${value.id}`} className="plan-slot__meal">
                    <img src={value.image} alt={value.title} />
                    <span>{value.title}</span>
                </Link>
            )}
        </div>
    );
}

function WeeklyPlan() {
    const { favorites } = useFavorites();
    const { plan, setMeal, clearPlan } = usePlan();
    const today = new Date().getDay();

    return (
        <div className="planner">
            <header className="planner__header">
                <div>
                    <p className="planner__eyebrow">Weekly plan</p>
                    <h1>Your week, mapped out.</h1>
                </div>
                <button type="button" className="planner__clear" onClick={clearPlan}>
                    Clear plan
                </button>
            </header>

            <BudgetTracker />

            {favorites.length === 0 && (
                <p className="planner__emtpy">
                    You haven't favorited any meals yet.{" "}
                    <Link to="/browsemeals">Browse meals</Link> and tap the heart to add 
                    some, then pick them here.
                </p>
            )}

            <div className="planner__scroll">
                <div className="planner__grid">
                    {DAYS.map((day, index) => (
                        <section key={day} className={`plan-day ${index === today ? "is-today" : ""}`}>
                            <h2>{day}</h2>
                            {SLOTS.map((slot) => {
                                const key = slotKey(day, slot);
                                return (
                                    <PlanSlot
                                        key={key}
                                        label={slot}
                                        value={plan[key] ?? null}
                                        favorites={favorites}
                                        onChange={(meal) => setMeal(key, meal)}
                                     />
                                );
                            })}
                        </section>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default WeeklyPlan;