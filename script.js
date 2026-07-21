const API_KEY = "ae84740e";



const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

const moviesContainer = document.getElementById("moviesContainer");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

async function fetchMovies(movieName){

    loading.classList.remove("d-none");
    error.classList.add("d-none");
    moviesContainer.innerHTML="";

    try{

        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${movieName}`);

        const data = await response.json();

        if(data.Response==="False"){

            throw new Error(data.Error);

        }

        displayMovies(data.Search);

    }

    catch(err){

        error.classList.remove("d-none");
        error.innerText=err.message;

    }

    finally{

        loading.classList.add("d-none");

    }

}

function displayMovies(movies){

    moviesContainer.innerHTML="";

    movies.forEach(movie=>{

        const col=document.createElement("div");

        col.className="col-lg-3 col-md-4 col-sm-6 mb-4";

       
                col.innerHTML=`

<div
class="card h-100 shadow"
onclick="getMovieDetails('${movie.imdbID}')">

<img
src="${movie.Poster!="N/A" ? movie.Poster : "https://via.placeholder.com/300x450"}"
class="card-img-top">

<div class="card-body">

<h5 class="card-title">

${movie.Title}

</h5>

<p>

📅 ${movie.Year}

</p>

<p>

🎥 ${movie.Type}

</p>

<button class="btn btn-danger">

View Details

</button>

</div>

</div>
        `;

        moviesContainer.appendChild(col);

    });

}
async function getMovieDetails(id){

const response=await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`);

const movie=await response.json();

document.getElementById("movieTitle").innerText=movie.Title;

document.getElementById("moviePoster").src=movie.Poster;

document.getElementById("movieYear").innerText=movie.Year;

document.getElementById("movieGenre").innerText=movie.Genre;

document.getElementById("movieRuntime").innerText=movie.Runtime;

document.getElementById("movieDirector").innerText=movie.Director;

document.getElementById("movieActors").innerText=movie.Actors;

document.getElementById("movieRating").innerText=movie.imdbRating;

document.getElementById("moviePlot").innerText=movie.Plot;

const modal=new bootstrap.Modal(document.getElementById("movieModal"));

modal.show();

}

searchBtn.addEventListener("click",()=>{

    const movieName=searchInput.value.trim();

    if(movieName===""){

        error.classList.remove("d-none");

        error.innerText="Please enter a movie name.";

        return;

    }

    fetchMovies(movieName);

});

searchInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        searchBtn.click();

    }

});
document.querySelectorAll(".quick-search").forEach(button=>{

button.addEventListener("click",()=>{

searchInput.value=button.innerText;

fetchMovies(button.innerText);

});

});

fetchMovies("Batman");