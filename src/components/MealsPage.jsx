import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function MealsPage() {
    const { category } = useParams();
    const [meals, setMeals] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchMeals = async () => {
            setLoading(true);
            try {
                const res = await fetch(
                    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`,
                );
                const data = await res.json();
                setMeals(data.meals);
            } catch (err) {
                console.error(err);
            }
            setLoading(false);
        };

        fetchMeals();
    }, [category]);

    return (
        <div>
            <h1>{category} Meals</h1>

            {loading && <p>Loading...</p>}

            <div className="meal-container">
                {meals.map((meal) => (
                    <div key={meal.idMeal} className="meal-card">
                        <img src={meal.strMealThumb} alt={meal.strMeal} />
                        <h3>{meal.strMeal}</h3>
                    </div>
                ))}
            </div>
        </div>
    );
}
