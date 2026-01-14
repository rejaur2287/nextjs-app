const fetchSingleMeal = async (id) => {
  try {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    const data = await res.json();
    console.log(data);

    // setMeals(data?.meals || []);
    return data.meals;
  } catch (error) {
    console.log(error);
    return [];
  }
};

export async function generateMetadata({ params }) {
  // read route params
  const { id } = await params;

  // fetch data
  const [singleMeal] = await fetchSingleMeal(id);
  console.log(singleMeal);

  return {
    title: singleMeal.strMeal,
    description: singleMeal.strInstructions,
  };
}

export default async function SingleMealPage({ params }) {
  const p = await params;

  const [singleMeal] = await fetchSingleMeal(p?.id);

  return (
    <div>
      {/* <p>{JSON.stringify(singleMeal)}</p> */}
      <h1 className="text-2xl font-bold">{singleMeal.strMeal}</h1>
      <h1>{singleMeal.strInstructions}</h1>
    </div>
  );
}
