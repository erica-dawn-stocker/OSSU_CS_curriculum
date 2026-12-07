

// Games in my library
const games = [
  { id: 1, title: "Skyrim", completed: true },
  { id: 2, title: "Cyberpunk 2077", completed: false },
  { id: 3, title: "Darkest Dungeon", completed: false },
  { id: 4, title: "The Witcher 3", completed: true }
];

// Map individual game to list items with completed emojis
const gameItems = games.map((game) => <li key={game.id}>{game.title}{game.completed ? "\u2705" : "\u274C"}</li>)

// function to create unordered list of gameItems
export default function MapExercise(){
  return <ul>{gameItems}</ul>
}