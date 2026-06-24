const quotes = [
  "The only way to do great work is to love what you do.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "Believe you can and you're halfway there.",
  "Dream big and dare to fail.",
  "Small steps every day lead to big results.",
  "Discipline is choosing what you want most over what you want now.",
  "Your future is created by what you do today, not tomorrow.",
  "Don't watch the clock; do what it does. Keep going.",
  "Opportunities don't happen. You create them.",
  "The harder you work for something, the greater you'll feel when you achieve it.",
  "Consistency beats intensity when intensity doesn't last.",
  "Success usually comes to those who are too busy to be looking for it.",
  "The secret of getting ahead is getting started.",
  "You don't have to be perfect to be amazing.",
  "Every expert was once a beginner.",
  "Mistakes are proof that you are trying.",
  "Difficult roads often lead to beautiful destinations.",
  "Progress is progress, no matter how small.",
  "Great things never come from comfort zones.",
  "Be stronger than your excuses.",
  "The best view comes after the hardest climb.",
  "Don't limit your challenges. Challenge your limits.",
  "Patience and persistence make an unbeatable combination.",
  "Stay positive, work hard, and make it happen.",
  "Your only competition is who you were yesterday.",
  "A little progress each day adds up to big results.",
  "Success begins with self-belief.",
  "Action is the foundational key to all success.",
  "You are capable of more than you know.",
  "Do something today that your future self will thank you for.",
  "Focus on the step in front of you, not the whole staircase.",
  "Nothing changes if nothing changes.",
  "Success is the sum of small efforts repeated day in and day out.",
  "The journey of a thousand miles begins with a single step.",
  "Hard work beats talent when talent doesn't work hard.",
  "Your dreams don't work unless you do.",
  "Every day is a new chance to improve yourself.",
  "Keep learning because life never stops teaching.",
  "Growth begins at the end of your comfort zone.",
  "Stay consistent. The results will come."
];

const button = document.querySelector('button');
const quote = document.querySelector('h1');

button.addEventListener('click', ()=>{
    const index = Math.floor(Math.random()*40);

    quote.textContent = quotes[index];
});