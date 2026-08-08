const zodiacSigns =[
    "Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini",
    "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"
];
const compliments = [
    "You have a heart full of kindness.",
    "Your smile brightens everyone's day.",
    "You inspire people with your positivity.",
    "You have an amazing sense of humor.",
    "Your confidence is truly admirable.",
    "You make people feel valued and appreciated.",
    "Your creativity knows no limits.",
    "You have a beautiful soul.",
    "You always find the good in every situation.",
    "Your determination is inspiring.",
    "You are stronger than you realize.",
    "Your intelligence shines through everything you do.",
    "You have an incredible ability to solve problems.",
    "Your honesty makes you trustworthy.",
    "You spread happiness wherever you go.",
    "Your patience is one of your greatest strengths.",
    "You have a contagious enthusiasm for life.",
    "Your generosity makes the world a better place.",
    "You are naturally talented at what you do.",
    "Your positive energy attracts great opportunities.",
    "You have a unique perspective that others admire.",
    "Your hard work always pays off.",
    "You make even ordinary moments special.",
    "You have the courage to chase your dreams.",
    "Your compassion makes you truly special.",
    "You are a wonderful friend and companion.",
    "Your optimism is refreshing.",
    "You have the ability to motivate everyone around you.",
    "Your presence brings comfort and peace.",
    "You are destined for great achievements.",
    "You are one of a kind, and that's your greatest strength."
];
const victimCardCompliments = [
    "You could win an Oscar for dramatic storytelling.",
    "You always find a way to make every story unforgettable.",
    "You have a talent for turning small moments into epic adventures.",
    "Your resilience always shines after every challenge.",
    "You somehow survive every plot twist life throws at you.",
    "You make even Monday mornings sound like an action movie.",
    "You have a legendary collection of life stories.",
    "You never give up, no matter how dramatic the situation gets.",
    "Your patience deserves an award.",
    "You always bounce back stronger than before.",
    "You're the hero of your own story.",
    "You know how to keep life interesting.",
    "You can laugh at yourself, and that's a superpower.",
    "You always have a story that keeps everyone listening.",
    "Your determination is stronger than any obstacle.",
    "You turn life's challenges into memorable experiences.",
    "You're proof that every setback has a comeback.",
    "Your optimism eventually wins every battle.",
    "You always find a reason to smile in the end.",
    "You're tougher than you give yourself credit for."
];
const recommendations = [
    "Take a few minutes today to appreciate the little things around you.",
    "Trust your instincts—they're leading you in the right direction.",
    "Step outside your comfort zone and try something new.",
    "Spend quality time with your loved ones today.",
    "Drink plenty of water and take care of your health.",
    "Stay positive even when things don't go as planned.",
    "Focus on one goal today instead of multitasking.",
    "Take a break from social media and enjoy the present moment.",
    "Believe in yourself—you are capable of amazing things.",
    "Don't let fear stop you from chasing your dreams.",
    "Practice gratitude by listing three things you're thankful for.",
    "Listen more than you speak; you may learn something valuable.",
    "Organize your workspace to improve your productivity.",
    "Read a few pages of a good book today.",
    "Smile more—it can brighten both your day and someone else's.",
    "Forgive yourself for past mistakes and move forward.",
    "Take a short walk to refresh your mind.",
    "Be open to new opportunities that come your way.",
    "Save a little money today for your future goals.",
    "Don't compare yourself to others; everyone has their own journey.",
    "Share kindness with a stranger—you never know its impact.",
    "Trust the process and stay patient with your progress.",
    "Challenge yourself to learn a new skill this week.",
    "Spend some time doing what truly makes you happy.",
    "Take deep breaths whenever you feel stressed.",
    "Be honest with yourself about what you truly want.",
    "Celebrate your small achievements—they all matter.",
    "Keep an open mind and embrace change with confidence.",
    "Remember that every setback is a setup for a comeback.",
    "Your future is shaped by the choices you make today—choose wisely."
];
const predictions = [
    "A pleasant surprise is waiting for you this week.",
    "Today is the perfect day to take a bold step toward your dreams.",
    "Someone you least expect will appreciate your efforts.",
    "Good news related to your career or studies is on the horizon.",
    "Your confidence will attract exciting new opportunities.",
    "A meaningful conversation will brighten your day.",
    "An old friend may reconnect with you soon.",
    "Your hard work will soon be recognized and rewarded.",
    "A lucky opportunity will appear when you least expect it.",
    "This is a great time to learn a new skill or hobby.",
    "A small act of kindness will bring unexpected happiness.",
    "Your positive energy will inspire those around you.",
    "A financial opportunity may come your way soon.",
    "This month brings growth, confidence, and new beginnings.",
    "You will overcome a challenge that has been holding you back.",
    "Your creativity will help you solve an important problem.",
    "A new adventure or journey may be closer than you think.",
    "Trust your instincts—they will guide you to success.",
    "Love, friendship, or happiness is about to enter your life.",
    "The stars suggest that your best days are still ahead."
];

const form = document.getElementById("astroForm");
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const fname = document.getElementById("fname").value;
    const lname = document.getElementById("lname").value;
    const day = parseInt(document.getElementById("day").value);
    const month = parseInt(document.getElementById("month").value);
    const year = parseInt(document.getElementById("year").value);

    const text = `Hi ${fname} ${lname}, Your Zodiac sign is ${zodiacSigns[month-1]}
    .${compliments[day-1]}. ${victimCardCompliments[year%20]}. ${recommendations[(day*month)%30]}.
    ${predictions[(fname.length*lname.length)%20]}`;

    document.getElementById('result').textContent = text;
})