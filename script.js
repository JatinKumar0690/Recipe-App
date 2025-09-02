const searchBox = document.querySelector(".search-box");
const searchBtn = document.querySelector(".search-btn");
const recipeContainer = document.querySelector(".recipe-container");
const recipDetailsContent = document.querySelector(".recipe-details-content");
const recipeCloseBtn = document.querySelector(".recipe-close-btn");


const fetchRecipe = async (query) => {
    recipeContainer.innerHTML = "<h2>Showing Recipes........</h2>"
    const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const response = await data.json();
    try {
    recipeContainer.innerHTML = "";
    response.meals.forEach(meal => {
        const recipeDiv = document.createElement('div');
        recipeDiv.classList.add('recipe');
        recipeDiv.innerHTML = `
        <img src = "${meal.strMealThumb}">
        <h3>${meal.strMeal}</h3>
        <p><span>${meal.strArea} </span>Dish</P>
        <p>Belongs To <span>${meal.strCategory}</span> category</p>
        `
        const button = document.createElement('button');
        button.innerText = "view Recipe";
        recipeDiv.appendChild(button);
        // Adding event listener to recipe button
        button.addEventListener('click',() => {
            openRecipePopUp(meal);
        })

        recipeContainer.appendChild(recipeDiv);

        
    });
    } catch(error) {
        recipeContainer.innerHTML = "<h2>Error In Fetching Recipe, search some food</h2>"
    }
};
//Function to fetch ingredients and measurements
const fetchIngredients = (meal) => {
    let ingredientsList = "";
    for(let i=1; i<=20; i++) {
        const ingredients = meal[`strIngredient${i}`];
        if(ingredients) {
            const measure = meal[`strMeasure${i}`];
            ingredientsList += `<li>${measure} ${ingredients}</li>`
        } else {
            break;
        }
    }
    return ingredientsList;
}

openRecipePopUp = (meal) => {
    recipDetailsContent.innerHTML = `
    <h2 class="recipeName">${meal.strMeal}</h2>
    <h3>Ingriendts:</h3>
    <ul class="IngredientList">${fetchIngredients(meal)}</ul>
    <div  class="recipeInstructions">
        <h3>Instructions:</h3>
        <p>${meal.strInstructions}</p>
    </div>
    `
    
    recipDetailsContent.parentElement.style.display = "block";
}
recipeCloseBtn.addEventListener('click', () => {
    recipDetailsContent.parentElement.style.display = "none";
})

searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const searchInput = searchBox.value.trim();
    if(!searchInput) {
        recipeContainer.innerHTML = `<h2>Type The Meal In The Search Box </h2>`
        return;
    }
    fetchRecipe(searchInput);
});


