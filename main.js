/* ============================================================
   Week 7 — Random Joke Generator
   ------------------------------------------------------------
   Fetch a joke from a real API and show it on the page.
   Click the button to load a new one.
   ============================================================ */


// The API endpoint that returns a random joke
const JOKE_URL = "https://v2.jokeapi.dev/joke/Programming?type=twopart&safe-mode";

// midkaan wuu shaqeyn wayay

// "https://official-joke-api.appspot.com/random_joke";

// Grab the elements where the joke will go
const setupEl = document.getElementById("setup");
const punchlineEl = document.getElementById("punchline");

// 
const new_joke_btn = document.querySelector("#new-joke");


/* ------------------------------------------------------------
   Task 1 + Task 5: fetchJoke()

   1. Use fetch() + await to get the data from JOKE_URL
   2. Use await response.json() to turn it into a JS object
   3. Pass the joke to displayJoke()
   5. Wrap it all in try / catch — on error, console.error it
      and show "Couldn't load a joke" in setupEl
   ------------------------------------------------------------ */

async function fetchJoke() {
  // Show a loading message while we wait for the data
  setupEl.textContent = "Loading...";
  punchlineEl.textContent = "";
  new_joke_btn.disabled = true;

  // ✍️ Solve it here ✍️
   try {
      const res = await fetch(JOKE_URL);
      const data =  await res.json();

      displayJoke(data);
      
   } catch(err){
      console.log(err);
      setupEl.textContent = "Couldn't load a joke";
   }
   
}


/* ------------------------------------------------------------
   Task 2: displayJoke(joke)

   Put the joke on the page, inside the displayJoke function:
   - set setupEl.textContent to joke.setup
   - set punchlineEl.textContent to joke.punchline
   
   ------------------------------------------------------------ */

function displayJoke(joke) {
  // ✍️ Solve it here ✍️
   setupEl.textContent = joke.setup;
   punchlineEl.textContent = joke.delivery;
   new_joke_btn.disabled = false;
}


/* ------------------------------------------------------------
   Task 4: When #new-joke is clicked, load a new joke
   ------------------------------------------------------------ */

// ✍️ Solve it here ✍️


new_joke_btn.addEventListener("click", () => {
   fetchJoke();
})


/* ------------------------------------------------------------
   Task 3: Load a joke when the page opens
   ------------------------------------------------------------ */

// ✍️ Solve it here ✍️

fetchJoke();
