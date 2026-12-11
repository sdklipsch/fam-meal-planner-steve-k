import { useState } from "react";
import { Link } from "react-router";
import { usePlan } from "../context/PlanContext";
import { useProfile } from "../context/ProfileContext";
import { costFor } from "../utils/nutrition";

function BudgetTracker() {
    const { plan, budget, setBudget } = usePlan();
    const { targets } = useProfile();
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState("");
    const [error, setError] = useState("");
    
    const meals = Object.values(plan)
    const spent = meals.reduce((sum, meal)=> sum + costFor(meal, targets), 0);
    const remaining = budget - spent;
    const over = budget > 0 && spent > budget;
    const percent = budget > 0 ? Math.min(100, (spent / budget) * 100) : 0;

    const startEditing = () => {
        setDraft(budget || "");
        setEditing(true);
    };

    const handleSave = (e) => {
        e.preventDefault();
        const value = Number(draft);
        if (!(value > 0)) {
            setError("Enter an amount greater than $0");
            return
        }
        setError("");
        setBudget(value);
        setEditing(false);
    };

    // No budget set yet or the user clicks edit
    if (budget === 0 || editing) {
        return (
            <section className="budget">
                <p className="budget__eyebrow">Weekly budget</p>
                <form className="budget__form" onSubmit={handleSave}>
                    <label>How much do you want to spend on meals this week?
                        <div className="budget__input">
                            <span>$</span>
                            <input
                              type="number"
                              min="1"
                              step="1"
                              value={draft}
                              onChange={(e) => setDraft(e.target.value)}
                              placeholder="100"
                              required
                            />
                            {error && <span className="field-error">{error}</span>}
                        </div>
                    </label>
                    <button type="submit">Save goal</button>
                </form>
            </section>
        );
    }

    return (
        <section className={`budget ${over ? "is-over" : ""}`}>
            <div className="budget__top">
                <p calssName="budget__eyebrow">Weekly budget</p>
                <button type="button" className="budget__edit" onClick={startEditing}>
                    Edit goal
                </button>
            </div>

            <p className="budget__amount">
                ${spent.toFixed(2)} <span>of ${budget.toFixed(2)}</span>
            </p>

            <div
              className="budget__bar"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={budget}
              aria-valuenow={Math.min(spent, budget)}
            >
                <div className="budget__fill" style={{ width: `${percent}% `}} />
            </div>

            <p className="budget__note">
                {over
                    ? `$${Math.abs(remaining).toFixed(2)} over budget`
                    : `$${remaining.toFixed(2)} left`}
                { " · " }
                {meals.length} {meals.length === 1 ? "meal" : "meals"} planned
            </p>

            {!targets && (
                <p className="budget__hint">
                    Cost assume 1 serving per meal. <Link to="/">Add your profile</Link> to size portions for you.
                </p>
            )}
        </section>
    );
}

export default BudgetTracker;