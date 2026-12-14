// profile.js - prints a short profile card using variables, template literals, and typeof checks

const firstName = "Ana";
const homeCity = "Kutaisi";
const isStudent = true;

let age = 20;
let sessionsDone = 2;
let favoriteStack = "JavaScript & React";


sessionsDone += 1;

console.log(`=== Profile Card ===`);
console.log(`Name: ${firstName}`);
console.log(`City: ${homeCity}`);
console.log(`Age: ${age}`);
console.log(`Completed sessions: ${sessionsDone}`);
console.log(`Student status: ${isStudent}`);
console.log(`Favorite stack: ${favoriteStack}`);

console.log(`--- typeof checks ---`);
console.log(`typeof firstName: ${typeof firstName}`);
console.log(`typeof sessionsDone: ${typeof sessionsDone}`);
console.log(`typeof isStudent: ${typeof isStudent}`);