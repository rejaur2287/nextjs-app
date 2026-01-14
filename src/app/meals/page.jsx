import Link from "next/link";
import MealSearchInput from "./components/MealSearchInput";
import Image from "next/image";

export const metadata = {
  title: "All Meals",
  description: "Meals loaded from Meals DB",
};

export default async function MealsPage({ searchParams }) {
  const query = await searchParams;

  const fetchMeals = async () => {
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query.search}`
      );
      const data = await res.json();
      // console.log(data);

      // setMeals(data?.meals || []);
      return data.meals;
    } catch (error) {
      console.log(error);
      return [];
    }
  };
  const meals = await fetchMeals();

  return (
    <div>
      <div className="flex justify-center">
        <MealSearchInput></MealSearchInput>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {meals?.map((singleMeal) => {
          return (
            <div key={singleMeal?.idMeal}>
              <Image
                src={singleMeal?.strMealThumb}
                alt={singleMeal?.strMeal}
                width={641}
                height={641}
              />
              <p className="text-2xl font-bold">{singleMeal?.strMeal}</p>
              <p>{singleMeal?.strInstructions}</p>
              <Link href={`/meals/${singleMeal.idMeal}`}>
                <button className="bg-amber-600 p-2">Details</button>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
