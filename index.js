const foodCon = document.querySelector('.food-con')
const mealDetails = document.querySelector('.meal-details')
const mealName = document.querySelector('#meal-name')
const mealFirstName = document.querySelector('#meal-first-name')
const navMenu = document.querySelector('.nav-menu-box')
const navExitBtn = document.querySelector('.exit-btn')
const navMenuBtn = document.querySelector('.menu-btn')
const navBar = document.querySelector('nav')
const navSideBar = document.querySelector('.nav-side')
const homeBtn = document.querySelector('.d-home')
const searchDisBtn = document.querySelector('.d-search')
const allCategoryBtn = document.querySelector('.d-Cat')
const allAreasBtn = document.querySelector('.d-area')
const allIngradBtn = document.querySelector('.d-ingrad')
const catItem = document.querySelector(".item")
let meal = mealName.value.trim()
let mealFirst = mealFirstName.value.trim()
const homePage=document.querySelector('.home')
const aboutPage=document.querySelector('.about')
const searchInputs=document.querySelector('.search-inputs')


// NAvBAr
window.addEventListener('click', function (e) {
    if (e.target == navMenu || e.target == navMenuBtn || e.target == navExitBtn) {
        navExitBtn.classList.toggle('d-none')
        navMenuBtn.classList.toggle('d-none')
        navBar.classList.toggle('opened')
        navSideBar.classList.toggle('opened')
    }
    else if (e.target == homeBtn) {
        displaySearch(meal, fetchData)
        homePage.classList.remove('d-none')
        aboutPage.classList.remove('d-none')
        foodCon.classList.add('d-none')
        searchInputs.classList.add('d-none')
    }
    else if (e.target == searchDisBtn) {
        displaySearch(meal, fetchData)
        homePage.classList.add('d-none')
        aboutPage.classList.add('d-none')
        searchInputs.classList.remove('d-none')
        foodCon.classList.remove('d-none')
    }
    else if (e.target == allCategoryBtn) {
        displayAllCategory()
        homePage.classList.add('d-none')
        aboutPage.classList.add('d-none')
        foodCon.classList.remove('d-none')
        searchInputs.classList.add('d-none')
    }
    else if (e.target == allAreasBtn) {
        displayAllArea()
        homePage.classList.add('d-none')
        aboutPage.classList.add('d-none')
        foodCon.classList.remove('d-none')
        searchInputs.classList.add('d-none')
    }
    else if (e.target == allIngradBtn) {
        displayAllIngrad()
        homePage.classList.add('d-none')
        aboutPage.classList.add('d-none')
        foodCon.classList.remove('d-none')
        searchInputs.classList.add('d-none')
    }

})




// FETCHING DATA

async function fetchData(name) {
    return await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`)
}


async function fetchDataByFirst(name) {
    return await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${name}`)
}

async function fetchALlCategoryData() {
    let res = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
    return res
}


async function fetchOneCategoryData(name) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`)
    return res
}

async function fetchAllAreas() {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`)
    return res
}

async function fetchOneArea(name) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${name}`)
    return res
}


async function fetchAllIngrad() {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`)
    return res
}


async function fetchOneIngrad(name) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${name}`)
    return res
}

async function fetchDetailsData(id)
{
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
    return res
}


// DISPLAY METHODS

async function displaySearch(m, fetchMethod) {
    let wa = await fetchMethod(m)
    let fetch = await wa.json()
    let data = fetch.meals
    let str = '';
    for (let i = 0; i < data.length; i++) {
        str += `
        <div id=${data[i].idMeal} class="item rounded-3">
                <div class="inner shadow rounded-4 overflow-hidden position-relative">
                    <img class="w-100 img-trans rounded-3" src=${data[i].strMealThumb} alt="Desc">
                    <div class="layer position-absolute text-white top-0 bottom-0 start-0 end-0  rounded-3">
                        <div class="trans-left m-5">
                            <h3 class="movie-name fs-2 my-4 text-center">${data[i].strMeal}</h3>
                        </div>
                    </div>
                </div>
            </div>
            `;
    }
    foodCon.innerHTML = str

}

// display with search by name

mealName.addEventListener('input', function () {
    meal = mealName.value.trim()
    displaySearch(meal, fetchData)
})

// display with search by first char name

mealFirstName.addEventListener('input', function () {
    mealFirst = mealFirstName.value.trim()
    if (mealFirst) display(mealFirst, fetchDataByFirst)
    else displaySearch('a', fetchDataByFirst)
})


// display All CAtegories

async function displayAllCategory() {
    let d = await fetchALlCategoryData()
    let fetch = await d.json()
    let data = fetch.categories
    let str = ``;
    for (let i = 0; i < data.length; i++) {
        str += `
                    <div id=${data[i].strCategory} class="item category rounded-3">
                <div class="inner shadow rounded-4 overflow-hidden position-relative">
                    <img class="w-100 img-trans rounded-3" src=${data[i].strCategoryThumb} alt="Desc">
                    <div class="layer position-absolute text-white top-0 bottom-0 start-0 end-0  rounded-3">
                        <div class="mx-5">
                            <h3 class="category-name fs-2  text-center">${data[i].strCategory}</h3>
                        </div>
                        <p class='mx-2 fs-5'>${data[i].strCategoryDescription}<p/>
                    </div>
                </div>
            </div>
                </div> `;
    }

    foodCon.innerHTML =str
}


// display Category By Name

async function displayOneCategory(m) {
    let wa = await fetchOneCategoryData(m)
    let fetch = await wa.json()
    let data = fetch.meals
    let str = '';
    for (let i = 0; i < data.length; i++) {
        str += `
        <div id=${data[i].idMeal} class="item rounded-3">
                <div class="inner shadow rounded-4 overflow-hidden position-relative">
                    <img class="w-100 img-trans rounded-3" src=${data[i].strMealThumb} alt="Desc">
                    <div class="layer position-absolute text-white top-0 bottom-0 start-0 end-0  rounded-3">
                        <div class="trans-left m-5">
                            <h3 class="movie-name fs-2 my-4 text-center">${data[i].strMeal}</h3>
                        </div>
                    </div>
                </div>
            </div>
            `;
    }
    foodCon.innerHTML = str

}

window.addEventListener('click', function (e) {
    let catId = e.target.closest('.item').id
    displayOneCategory(catId)
})



// Display All Areas



async function displayAllArea() {
    let d = await fetchAllAreas()
    let fetch = await d.json()
    let data = fetch.meals
    let str = ``;
    for (let i = 0; i < data.length; i++) {
        str += `
        <div id=${data[i].strArea} class="item rounded-3">
                <div class="inner shadow rounded-4 overflow-hidden position-relative">
                    <div class='d-flex flex-column align-items-center gy-5 shadow rounded-4 py-4 justify-content-center'>
                        <i class="fa-solid fa-earth-americas fa-spin fs-1 text-success fa-spin-reverse"></i>
                        <h3 class="category-name fs-2 my-3 text-center">${data[i].strArea}</h3>
                </div>
            </div>
                </div>
               `;
    }
    foodCon.innerHTML = str
}


// display one area

async function displayOneArea(m) {
    let wa = await fetchOneArea(m)
    let fetch = await wa.json()
    let data = fetch.meals
    let str = '';
    for (let i = 0; i < data.length; i++) {
        str += `
        <div id=${data[i].idMeal} class="item rounded-3">
                <div class="inner shadow rounded-4 overflow-hidden position-relative">
                    <img class="w-100 img-trans rounded-3" src=${data[i].strMealThumb} alt="Desc">
                    <div class="layer position-absolute text-white top-0 bottom-0 start-0 end-0  rounded-3">
                        <div class="trans-left m-5">
                            <h3 class="movie-name fs-2 my-4 text-center">${data[i].strMeal}</h3>
                        </div>
                    </div>
                </div>
            </div>
            `;
    }
    foodCon.innerHTML = str

}



window.addEventListener('click', function (e) {
    let catId = e.target.closest('.item').id
    displayOneArea(catId)
})


// Display All INgrad



async function displayAllIngrad() {
    let d = await fetchAllIngrad()
    let fetch = await d.json()
    let data = fetch.meals
    let str = ``;
    for (let i = 0; i < data.length; i++) {


        str += ` 
        <div id=${data[i].strIngredient} class="item category rounded-3">
                <div class="inner shadow rounded-4 overflow-hidden position-relative">
                    <img class="w-100 img-trans rounded-3" src=${data[i].strThumb} alt="Desc">
                    <div class="layer position-absolute text-white top-0 bottom-0 start-0 end-0  rounded-3">
                        <div class="mx-5">
                            <h3 class="category-name fs-2  text-center">${data[i].strIngredient}</h3>
                        </div>
                        <p class='mx-2 fs-5'>${data[i].strDescription}<p/>
                    </div>
                </div>
            </div>
            `;
    }
    foodCon.innerHTML = str
}


// display one Ingrad

async function displayOneIngrad(m) {
    let wa = await fetchOneIngrad(m)
    let fetch = await wa.json()
    let data = fetch.meals
    let str = '';
    for (let i = 0; i < data.length; i++) {
        str += `
        <div id=${data[i].idMeal} class="item rounded-3">
                <div class="inner shadow rounded-4 overflow-hidden position-relative">
                    <img class="w-100 img-trans rounded-3" src=${data[i].strMealThumb} alt="Desc">
                    <div class="layer position-absolute text-white top-0 bottom-0 start-0 end-0  rounded-3">
                        <div class="trans-left m-5">
                            <h3 class="movie-name fs-2 my-4 text-center">${data[i].strMeal}</h3>
                        </div>
                    </div>
                </div>
            </div>
            `;
    }
    foodCon.innerHTML = str

}



window.addEventListener('click', function (e) {
    let catId = e.target.closest('.item').id
    displayOneIngrad(catId)
})



// Display the Meal with All Details

async function displayMealDetails(i)
{
    let wa= await fetchDetailsData(i)
    let fetch = await wa.json()
    let data =fetch.meals
    let str =`` ;
    
    const meal = data[0];

    // Extract ingredients + measures
    let ingredients = [];

    for (let i = 1; i <= 20; i++) {
        let ing = meal[`strIngredient${i}`];
        let measure = meal[`strMeasure${i}`];

        if (ing && ing.trim() !== "") {
            ingredients.push(`${measure} ${ing}`.trim());
        }
    }

    // Build the ingredients HTML
    let ingredientsHTML = ingredients.map(item => {
        return `<p class="fs-5 bg-info w-fit px-3 py-1 rounded-2">${item}</p>`;
    }).join("");

        str+=`
                    <div class="item col-lg-4 pe-3">
                        <div class="inner mt-5">
                            <img class="meal-poster rounded-4 w-100" src=${data[0].strMealThumb}>
                            <h3 class="mt-2">${data[0].strMeal}</h3>
                        </div>
                    </div>
                    <div class="item  col-lg-8">
                        <div class="inner mt-5">
                            <h2 class="h1">Instructions</h2>
                            <p class="fs-5">${data[0].strInstructions}</p>
                            <p class="fs-3 fw-bold">Area : <span class="fw-normal">${data[0].strArea}</span></p>
                            <p class="fs-3 fw-bold">Category : <span class="fw-normal">${data[0].strCategory}</span></p>
                            <p class="fs-3 fw-bold">Recipes : </p>
                            <div class="d-flex flex-wrap gap-2">
                                 ${ingredientsHTML}
                            </div>
                            <p class="fs-3 fw-bold">Tags :</p>
                            <button class="btn btn-outline-success me-2 px-4 py-2 text-white fs-5">Source</button>
                            <button class="btn btn-outline-danger px-4 py-2 text-white fs-5"><a class='you-link' target="_blank" href=${data[0].strYoutube}>Youtube</a></button>
                        </div>
                    </div>
                    ` ;

                    mealDetails.innerHTML= str ;

}

window.addEventListener('click', function (e) {
    let catId = e.target.closest('.item').id
    console.log(catId)
    displayMealDetails(catId)
})

