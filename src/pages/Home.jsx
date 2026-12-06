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

function Home() {
    const { profile, setProfile, targets } = useProfile();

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
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setProfile({
            name: form.name.trim(),
            age: Number(form.age),
            heightFt: Number(form.heightFt),
            heightIn: Number(form.heightIn || 0),
            weightLb: Number(form.weightLb),
            sex: form.sex,
            activity: Number(form.activity),
        });
    };

    return (
        <div className="home">
            <section className="home-hero">
                <p className="home-hero__eyebrow">Welcome</p>
                <h1>{profile?.name ? `Welcome back, ${profile.name}.` : "Delicious meals with the math already done."}</h1>
                <p>Tell us a little about you and we'll size every recipe to your needs.</p>
            </section>

            <form className="profile-form" onSubmit={handleSubmit}>
                <label>
                    Name
                    <input name="name" value={form.name} onChange={handleChange} required />
                </label>

                <label>
                    Age
                    <input type="number" name="age" min="18" max="100" value={form.age} onChange={handleChange} required />
                </label>

                <div className="profile-form__row">
                    <label>
                        Height (ft)
                        <input type="number" name="heightFt" min="3" max="8" value={form.heightFt} onChange={handleChange} required />
                    </label>
                    <label>
                        (in)
                        <input type="number" name="heightIn" min="0" max="11" value={form.heightIn} onChange={handleChange} />
                    </label>
                </div>

                <label>
                    Weight (lb)
                    <input type="number" name="weightLb" min="70" max="700" value={form.weightLb} onChange={handleChange} required />
                </label>

                <label>
                    Sex (used to calculate calories)
                    <select name="sex" value={form.sex} onChange={handleChange} required>
                        <option value="" disabled>Select...</option>
                        <option value="female">Female</option>
                        <option value="male">Male</option>
                        <option value="other">Other / prefer not to say</option>
                    </select>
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