document.addEventListener("DOMContentLoaded", () => {
  const Btn = document.getElementById("searchBtn");
  const user = document.getElementById("countryInput");
  const container = document.getElementById("cardsContainer");

  
  Btn.addEventListener("click", () => {
    const countryName = user.value.trim();
    if (countryName) fetchMeals(countryName);
  });

  
  user.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const countryName = user.value.trim();
      if (countryName) fetchMeals(countryName);
    }
  });

  
  async function fetchMeals(countryName) {
    container.innerHTML = ""; 

    try {
      const response = await fetch(
        "https://www.themealdb.com/api/json/v1/1/filter.php?a=" + countryName
      );
      const data = await response.json();

      if (!data.meals) {
        const p = document.createElement("p");
        p.textContent = `No meals found for "${countryName}"`;
        p.style.textAlign = "center";
        p.style.color = "#4B5563";
        container.appendChild(p);
        return;
      }

      data.meals.forEach((meal) => createMealCard(meal));
    } catch (err) {
      console.error(err);
      const p = document.createElement("p");
      p.textContent = "Error fetching meals.";
      p.style.textAlign = "center";
      p.style.color = "#4B5563";
      container.appendChild(p);
    }
  }


  function createMealCard(meal) {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.className = "image";
    img.src = meal.strMealThumb;
    img.alt = meal.strMeal;

    const h3 = document.createElement("h3");
    h3.className = "title";
    h3.textContent = meal.strMeal;

    card.appendChild(img);
    card.appendChild(h3);
    container.appendChild(card);
  }
});
