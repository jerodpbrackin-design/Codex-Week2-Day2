let prompt = require("prompt-sync")();

let feedbackComments = [""]; //1 to 5 where 5 is excellent
let satisfactionRatings = [0];

const numberOfRatings = parseInt(
  prompt("How many ratings would you like to enter? "),
  10
);

for (let i = 0; i < numberOfRatings; i++) {
  const comment = prompt(`Enter comment #${i + 1}`);
  const rating = prompt(`Enter the rating (1-5) for comment "${comment}": `);

  if (rating >= 1 && rating <= 5) {
    satisfactionRatings.push(rating);
    feedbackComments.push(comment);
  }
}

console.table(feedbackComments);
console.table(satisfactionRatings);
