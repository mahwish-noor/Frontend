const quotes = [
  "The best way to predict the future is to create it. — Peter Drucker",
  "Success is not final, failure is not fatal: It is the courage to continue that counts. — Winston Churchill",
  "The only way to do great work is to love what you do. — Steve Jobs",
  "Don't watch the clock; do what it does. Keep going. — Sam Levenson",
  "It does not matter how slowly you go as long as you do not stop. — Confucius",
  "Opportunities don't happen. You create them. — Chris Grosser",
  "You miss 100% of the shots you don't take. — Wayne Gretzky",
  "In the middle of every difficulty lies opportunity. — Albert Einstein",
  "What lies behind us and what lies before us are tiny matters compared to what lies within us. — Ralph Waldo Emerson",
  "The harder you work for something, the greater you'll feel when you achieve it. — Anonymous",
  "Success is not how high you have climbed, but how you make a positive difference to the world. — Roy T. Bennett",
  "Dream big and dare to fail. — Norman Vaughan",
  "Don't let yesterday take up too much of today. — Will Rogers",
  "The future belongs to those who believe in the beauty of their dreams. — Eleanor Roosevelt",
  "It always seems impossible until it's done. — Nelson Mandela",
  "The way to get started is to quit talking and begin doing. — Walt Disney",
  "Success usually comes to those who are too busy to be looking for it. — Henry David Thoreau",
  "It's not whether you get knocked down, it's whether you get up. — Vince Lombardi",
  "Believe you can and you're halfway there. — Theodore Roosevelt",
  "Do what you can, with what you have, where you are. — Theodore Roosevelt",

  "Your limitation—it's only your imagination. — Anonymous",
  "Push yourself, because no one else is going to do it for you. — Anonymous",
  "Great things never come from comfort zones. — Anonymous",
  "Don't stop until you're proud. — Anonymous",
  "Discipline is choosing between what you want now and what you want most. — Abraham Lincoln (attributed)",
  "Small progress is still progress. — Anonymous",
  "Stay hungry. Stay foolish. — Steve Jobs",
  "Be yourself; everyone else is already taken. — Oscar Wilde",
  "If you can dream it, you can do it. — Walt Disney",
  "Act as if what you do makes a difference. It does. — William James",

  "Hardships often prepare ordinary people for an extraordinary destiny. — C.S. Lewis",
  "Do one thing every day that scares you. — Eleanor Roosevelt",
  "Whether you think you can or you think you can't, you're right. — Henry Ford",
  "Everything you've ever wanted is on the other side of fear. — George Addair",
  "The secret of getting ahead is getting started. — Mark Twain",
  "A journey of a thousand miles begins with a single step. — Lao Tzu",
  "Failure is simply the opportunity to begin again, this time more intelligently. — Henry Ford",
  "Quality is not an act, it is a habit. — Aristotle",
  "Knowing yourself is the beginning of all wisdom. — Aristotle",
  "We become what we repeatedly do. Excellence, then, is not an act but a habit. — Aristotle",

  "Life is 10% what happens to us and 90% how we react to it. — Charles R. Swindoll",
  "The only limit to our realization of tomorrow is our doubts of today. — Franklin D. Roosevelt",
  "If opportunity doesn't knock, build a door. — Milton Berle",
  "The purpose of our lives is to be happy. — Dalai Lama",
  "Happiness depends upon ourselves. — Aristotle",
  "Never give up on a dream just because of the time it will take to accomplish it. The time will pass anyway. — Earl Nightingale",
  "Success is walking from failure to failure with no loss of enthusiasm. — Winston Churchill",
  "Don't count the days, make the days count. — Muhammad Ali",
  "If you want to lift yourself up, lift up someone else. — Booker T. Washington",
  "The expert in anything was once a beginner. — Helen Hayes",

  "Fall seven times and stand up eight. — Japanese Proverb",
  "A person who never made a mistake never tried anything new. — Albert Einstein",
  "Learn as if you will live forever, live like you will die tomorrow. — Mahatma Gandhi",
  "Live as if you were to die tomorrow. Learn as if you were to live forever. — Mahatma Gandhi",
  "You are never too old to set another goal or to dream a new dream. — C.S. Lewis",
  "What we think, we become. — Buddha",
  "The mind is everything. What you think you become. — Buddha",
  "If you are going through hell, keep going. — Winston Churchill",
  "Courage is resistance to fear, mastery of fear—not absence of fear. — Mark Twain",
  "The greatest glory in living lies not in never falling, but in rising every time we fall. — Nelson Mandela",

  "Your future is created by what you do today, not tomorrow. — Robert Kiyosaki",
  "Doubt kills more dreams than failure ever will. — Suzy Kassem",
  "Work hard in silence; let success make the noise. — Frank Ocean",
  "Every accomplishment starts with the decision to try. — John F. Kennedy",
  "Focus on being productive instead of busy. — Tim Ferriss",
  "You don't have to be great to start, but you have to start to be great. — Zig Ziglar",
  "Don't wish it were easier. Wish you were better. — Jim Rohn",
  "Either you run the day or the day runs you. — Jim Rohn",
  "Motivation gets you going, but discipline keeps you growing. — John C. Maxwell",
  "Success is the sum of small efforts, repeated day in and day out. — Robert Collier"
];
// button.addEventListener("click",()=>{

//     const index=Math.floor(Math.random()*quotes.length);

//     quote.textContent=quotes[index];

// });

const button = document.querySelector('button');
const quote = document.querySelector('h1');
button.addEventListener('click',()=>{
    const index = Math.floor(Math.random()*quotes.length);
    quote.textContent = quotes[index];

})