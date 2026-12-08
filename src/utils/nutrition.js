const MEALS_PER_DAY = 3;
const PROTEIN_G_PER_KG = 0.8; 

export function calculateTargets({ age, heightFt, heightIn, weightLb, sex, activity }) {
    const kg = weightLb * 0.45359237;
    const cm = (heightFt * 12 + heightIn) * 2.54;

    const sexOffset = sex === "male" ? 5 : sex === "female" ? -161 : -78;
    const bmr = 10 * kg + 6.25 * cm - 5 * age + sexOffset;

    const dailyCalories = Math.round(bmr * activity);
    const dailyProtein = Math.round(kg * PROTEIN_G_PER_KG);

    return {
        dailyCalories,
        dailyProtein,
        mealCalories: Math.round(dailyCalories / MEALS_PER_DAY),
        mealProtein: Math.round(dailyProtein / MEALS_PER_DAY),
    };
}

// Round to the nearest half serving, never below 0.5
export function recommendedServings(recipeCaloriesPerServing, mealCalories) {
    if(!recipeCaloriesPerServing || !mealCalories) return 1;
    const raw = mealCalories / recipeCaloriesPerServing;
    return Math.max(0.5, Math.round(raw * 2) / 2);
}

export function getNutrients (meal, name) {
    return meal.nutrition?.nutrients?.fing((n) => n.name === name)?.amount ?? null;
}

// servings the user should eat - default to 1 if no info

export function servingsFor(meal, targets) {
    if (!targets) return 1;
    return recommendedServings(getNutrients(meal, "Calories"), targets.mealCalories);
};

// divide price per serving by 100 since it is in cents and then multiply by the  user's recommended servings

export function costFor(meal, targets) {
    return (meal.pricePerServing / 100) * servingsFor(meal, targets);
}
