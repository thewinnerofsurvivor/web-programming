// Project data for the gallery. Plain data, no UI: App passes it down as props.
// Each project has a stable id, used as the React key.
const REPO = "https://github.com/thewinnerofsurvivor/web-programming/tree/main/";

const PROJECTS = [
  {
    id: "portfolio",
    title: "Personal Portfolio",
    description: "My portfolio site with a light/dark theme toggle and a Lighthouse accessibility score of 100.",
    tech: ["HTML", "CSS", "JavaScript", "Accessibility"],
    github: "https://github.com/thewinnerofsurvivor/portfolio",
    demo: "https://thewinnerofsurvivor.github.io/portfolio/",
  },
  {
    id: "product-card",
    title: "ProductCard Component",
    description: "A reusable React card composed from PriceTag, StarRating and StockBadge components.",
    tech: ["React", "JSX", "CSS"],
    github: REPO + "Week%2011/week11_1",
    demo: "../week11_1/product_card.html",
  },
  {
    id: "pokedex",
    title: "PokéAPI Pokédex",
    description: "Search any Pokémon and show its sprite, types and base stats from the PokéAPI.",
    tech: ["JavaScript", "Fetch API", "CSS"],
    github: REPO + "Week%206",
    demo: "../../Week%206/assignment_pokeapi_pokedex.html",
  },
  {
    id: "weather",
    title: "Open-Meteo Weather",
    description: "Current weather and forecast for a city, fetched from the free Open-Meteo API.",
    tech: ["JavaScript", "Fetch API"],
    github: REPO + "Week%206",
    demo: "../../Week%206/assignment_open_meteo_weather.html",
  },
  {
    id: "open-library",
    title: "Open Library Explorer",
    description: "Book search with loading, error and empty states over the Open Library API.",
    tech: ["JavaScript", "Fetch API", "CSS"],
    github: REPO + "Week%207",
    demo: "../../Week%207/assignment_api_explorer_open_library.html",
  },
  {
    id: "registration",
    title: "Registration Form",
    description: "A sign-up form with live JavaScript validation and accessible error messages.",
    tech: ["HTML", "JavaScript", "Accessibility"],
    github: REPO + "Week%208/week8_2",
    demo: "../../Week%208/week8_2/assignment_registration_form.html",
  },
  {
    id: "todo",
    title: "DOM To-Do List",
    description: "Add, complete and delete tasks by creating and removing DOM elements.",
    tech: ["JavaScript", "HTML"],
    github: REPO + "Week%204/week4_2",
    demo: "../../Week%204/week4_2/exercise_E3_todo_list.html",
  },
];
