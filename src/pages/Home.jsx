import { useState } from "react";
import { Link } from "react-router";
import { useProfile } from "../context/ProfileContext";
import { ArrowRight } from "lucide-react";

const ACTIVITY_LEVELS = [
    { value: 1.2, label: "Sedentary (little or no exercise)" },
    { value: 1.375, label: "Lightly active (1-3 days/week)" },
    { value: 1.55, label: "Moderately active (3-5 days/week)" },
    { value: 1.725, label: "Very active (6-7 days/week)" },
];

function validate(form) {
    const errors = {};

    if (!form.name.trim()) errors.name = "Please enter your name.";

    const age = Number(form.age);
    if (!form.age) errors.age = "Please enter your age.";
    else if (age < 18 || age > 100) errors.age = "Age must be between 18 and 100.";

    const feet = Number(form.heightFt);
    if (!form.heightFt) errors.heightFt = "Please enter your height in feet.";
    else if (feet < 3 || feet > 8) errors.heightFt = "Feet must be between 3 and 8 feet.";

    const inches = Number(form.heightIn);
    if (inches < 0 || inches > 11) errors.heightIn = "Inches must be between 0 and 11";

    const weight = Number(form.weightLb);
    if (!form.weightLb) errors.weightLb = "Please enter your weight.";
    else if (weight < 70 || weight > 700) errors.weightLb = "Weight must be between 70 and 700 lbs.";

    if (!form.sex) errors.sex = "Please choose an option";

    return errors;
}

function FieldError({ id, message }) {
    return message ? (
        <span id={id} className="field-error" role="alert">{message}</span>
    ) : null;
}

function Home() {
    const { profile, setProfile, targets } = useProfile();
    const [errors, setErrors] = useState({});
    const [saved, setSaved] = useState(false);

    const [ form, setForm ] = useState({
        name: profile?.name ?? "",
        age: profile?.age ?? "",
        heightFt: profile?.heightFt ?? "",
        heightIn: profile?.heightIn ?? "",
        weightLb: profile?.weightLb ?? "",
        sex: profile?.sex ?? "",
        activity: profile?.activity ?? 1.375,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: undefined })) // clear message if error is fixed
        setSaved(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const found = validate(form);
        setErrors(found);
        if (Object.keys(found).length > 0) return; // stop if anything is wrong

        setProfile({
            name: form.name.trim(),
            age: Number(form.age),
            heightFt: Number(form.heightFt),
            heightIn: Number(form.heightIn || 0),
            weightLb: Number(form.weightLb),
            sex: form.sex,
            activity: Number(form.activity),
        });
        setSaved(true);
    };

    return (
        <div className="home">
            <section className="home-hero">
                <p className="home-hero__eyebrow">Welcome</p>
                <h1>{profile?.name ? `Welcome back, ${profile.name}.` : "Delicious meals with the math already done."}</h1>
                <p>Tell us a little about you and we'll size every recipe to your needs.</p>
            </section>

            <form className="profile-form" onSubmit={handleSubmit} noValidate>
                <label>
                    Name
                    <input 
                        name="name" 
                        value={form.name} 
                        onChange={handleChange} 
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        required 
                    />
                    <FieldError id="name-error" message={errors.name} />
                </label>

                <label>
                    Age
                    <input 
                        type="number" 
                        name="age" 
                        min="18" 
                        max="100" 
                        value={form.age} 
                        onChange={handleChange} 
                        aria-invalid={!!errors.age}
                        aria-describedby={errors.age ? "age-error" : undefined}
                        required
                    />
                    <FieldError id="age-error" message={errors.age} />
                </label>

                <div className="profile-form__row">
                    <label>
                        Height (ft)
                        <input 
                            type="number" 
                            name="heightFt" 
                            min="3" max="8"
                            value={form.heightFt} 
                            onChange={handleChange} 
                            aria-invalid={!!errors.heightFt}
                            aria-describedby={errors.heightFt ? "heightFt-error" : undefined}
                            required 
                        />
                        <FieldError id="heightFt-error" message={errors.heightFt} />
                    </label>
                    <label>
                        (in)
                        <input 
                            type="number" 
                            name="heightIn" 
                            min="0" 
                            max="11" 
                            value={form.heightIn} 
                            onChange={handleChange} 
                            aria-invalid={!!errors.heightIn}
                            aria-describedby={errors.heightIn ? "heightIn-error" : undefined}
                        />
                        <FieldError id="heightIn-error" message={errors.heightIn} />
                    </label>
                </div>

                <label>
                    Weight (lb)
                    <input 
                        type="number" 
                        name="weightLb" 
                        min="70" 
                        max="700" 
                        value={form.weightLb} 
                        onChange={handleChange}
                        aria-invalid={!!errors.weightLb}
                        aria-describedby={errors.weightLb ? "weightLb-error" : undefined}
                        required 
                    />
                    <FieldError id="weightLb-error" message={errors.weightLb} />
                </label>

                <label>
                    Sex (used to calculate calories)
                    <select 
                        name="sex" 
                        value={form.sex}
                        onChange={handleChange}
                        aria-invalid={!!errors.sex}
                        aria-describedby={errors.sex ? "sex-error" : undefined}
                        required 
                    >
                        <option value="" disabled>Select...</option>
                        <option value="female">Female</option>
                        <option value="male">Male</option>
                        <option value="other">Other / prefer not to say</option>
                    </select>
                    <FieldError id="sex-error" message={errors.sex} />
                </label>

                <label>
                    Activity Level
                    <select name="activity" value={form.activity} onChange={handleChange}>
                        {ACTIVITY_LEVELS.map((a) => (
                            <option key={a.value} value={a.value}>{a.label}</option>
                        ))}
                    </select>
                </label>

                <button type="submit" className="profile-form__submit">Save my profile <ArrowRight size={18} /></button>

                {saved && (
                    <p className="profile-form__success" role="status">
                        Profile saved. Your dailt targets are below
                    </p>
                )}
            </form>

            {targets && (
                <section className="targets">
                    <h2>Your daily targets</h2>
                    <p><strong>{targets.dailyCalories}</strong> kcal and <strong>{targets.dailyProtein}g</strong> protein</p>
                    <p>That's about {targets.mealCalories} kcal and {targets.mealProtein}g protein per meal (3 meals a day).</p>
                    <Link to="/browsemeals">Browse meals</Link>
                </section>
            )}
        </div>
    );
}

export default Home;