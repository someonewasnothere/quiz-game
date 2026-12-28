const questions = [
  {
    q: "Which planet is known as the Red Planet?",
    choices: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: 1
  },
  {
    q: "What is the largest ocean on Earth?",
    choices: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: 3
  },
  {
    q: "Who wrote the play 'Romeo and Juliet'?",
    choices: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
    answer: 1
  },
  {
    q: "What is the chemical symbol for gold?",
    choices: ["Ag", "Gd", "Au", "Go"],
    answer: 2
  },
  {
    q: "Which country is home to the kangaroo?",
    choices: ["New Zealand", "South Africa", "Australia", "Brazil"],
    answer: 2
  },
  {
    q: "How many continents are there on Earth?",
    choices: ["5", "6", "7", "8"],
    answer: 2
  },
  {
    q: "What is the fastest land animal?",
    choices: ["Lion", "Cheetah", "Horse", "Gazelle"],
    answer: 1
  },
  {
    q: "Which gas do plants absorb from the atmosphere?",
    choices: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: 2
  },
  {
    q: "What is the capital city of Japan?",
    choices: ["Kyoto", "Osaka", "Seoul", "Tokyo"],
    answer: 3
  },
  {
    q: "Which instrument has 88 keys?",
    choices: ["Guitar", "Violin", "Piano", "Flute"],
    answer: 2
  },
  {
    q: "What is the hardest natural substance on Earth?",
    choices: ["Iron", "Diamond", "Quartz", "Titanium"],
    answer: 1
  },
  {
    q: "How many sides does a hexagon have?",
    choices: ["5", "6", "7", "8"],
    answer: 1
  },
  {
    q: "Which organ pumps blood through the human body?",
    choices: ["Lungs", "Liver", "Heart", "Kidneys"],
    answer: 2
  },
  {
    q: "What is the smallest prime number?",
    choices: ["0", "1", "2", "3"],
    answer: 2
  },
  {
    q: "In which city is the Eiffel Tower located?",
    choices: ["London", "Rome", "Paris", "Berlin"],
    answer: 2
  },
  {
    q: "Who painted the Mona Lisa?",
    choices: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
    answer: 2
  },
  {
    q: "What is the boiling point of water at sea level in Celsius?",
    choices: ["50°C", "90°C", "100°C", "120°C"],
    answer: 2
  },
  {
    q: "Which planet is closest to the Sun?",
    choices: ["Venus", "Mercury", "Mars", "Earth"],
    answer: 1
  },
  {
    q: "What is the capital of France?",
    choices: ["Lyon", "Marseille", "Paris", "Nice"],
    answer: 2
  },
  {
    q: "How many legs does a spider have?",
    choices: ["6", "8", "10", "12"],
    answer: 1
  },
  {
    q: "Which element has the chemical symbol 'O'?",
    choices: ["Gold", "Oxygen", "Osmium", "Iron"],
    answer: 1
  },
  {
    q: "What is the largest mammal in the world?",
    choices: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
    answer: 1
  },
  {
    q: "Which country gifted the Statue of Liberty to the United States?",
    choices: ["United Kingdom", "Spain", "France", "Italy"],
    answer: 2
  },
  {
    q: "What is the main language spoken in Brazil?",
    choices: ["Spanish", "Portuguese", "French", "English"],
    answer: 1
  },
  {
    q: "How many hours are in a day?",
    choices: ["12", "20", "24", "36"],
    answer: 2
  },
  {
    q: "Which desert is the largest hot desert in the world?",
    choices: ["Gobi", "Kalahari", "Sahara", "Mojave"],
    answer: 2
  },
  {
    q: "What is the square root of 64?",
    choices: ["6", "7", "8", "9"],
    answer: 2
  },
  {
    q: "Which bird is known for its ability to mimic human speech?",
    choices: ["Penguin", "Parrot", "Ostrich", "Eagle"],
    answer: 1
  },
  {
    q: "What is the capital of Canada?",
    choices: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
    answer: 2
  },
  {
    q: "Which metal is liquid at room temperature?",
    choices: ["Lead", "Mercury", "Zinc", "Copper"],
    answer: 1
  },
  {
    q: "How many players are on a soccer team on the field at one time?",
    choices: ["9", "10", "11", "12"],
    answer: 2
  },
  {
    q: "What is the longest river in the world?",
    choices: ["Mississippi", "Nile", "Yangtze", "Danube"],
    answer: 1
  },
  {
    q: "Which famous scientist developed the theory of relativity?",
    choices: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Nikola Tesla"],
    answer: 1
  },
  {
    q: "What is the freezing point of water in Fahrenheit?",
    choices: ["0°F", "16°F", "32°F", "40°F"],
    answer: 2
  },
  {
    q: "Which country is famous for inventing pizza?",
    choices: ["Greece", "France", "Italy", "Spain"],
    answer: 2
  },
  {
    q: "How many rings are on the Olympic flag?",
    choices: ["4", "5", "6", "7"],
    answer: 1
  },
  {
    q: "What is the capital of the United Kingdom?",
    choices: ["Dublin", "Edinburgh", "London", "Manchester"],
    answer: 2
  },
  {
    q: "Which planet has the most prominent ring system?",
    choices: ["Jupiter", "Saturn", "Uranus", "Neptune"],
    answer: 1
  },
  {
    q: "What do bees collect from flowers to make honey?",
    choices: ["Sap", "Nectar", "Water", "Seeds"],
    answer: 1
  },
  {
    q: "Which US state is known as the Sunshine State?",
    choices: ["California", "Texas", "Florida", "Arizona"],
    answer: 2
  },
  {
    q: "How many bones are in the adult human body?",
    choices: ["186", "206", "226", "256"],
    answer: 1
  },
  {
    q: "What is the capital of Germany?",
    choices: ["Munich", "Frankfurt", "Hamburg", "Berlin"],
    answer: 3
  },
  {
    q: "Which fictional wizard attended Hogwarts?",
    choices: ["Gandalf", "Merlin", "Harry Potter", "Dumbledore"],
    answer: 2
  },
  {
    q: "What is the chemical formula for water?",
    choices: ["CO2", "H2O", "O2", "NaCl"],
    answer: 1
  },
  {
    q: "Which animal is known as the Ship of the Desert?",
    choices: ["Horse", "Camel", "Llama", "Donkey"],
    answer: 1
  },
  {
    q: "In what year did the Titanic sink?",
    choices: ["1905", "1912", "1918", "1923"],
    answer: 1
  },
  {
    q: "Which continent is Egypt located in?",
    choices: ["Asia", "Europe", "Africa", "South America"],
    answer: 2
  },
  {
    q: "What is the largest planet in our solar system?",
    choices: ["Earth", "Saturn", "Jupiter", "Neptune"],
    answer: 2
  },
  {
    q: "Which fruit is known for having its seeds on the outside?",
    choices: ["Apple", "Strawberry", "Banana", "Orange"],
    answer: 1
  },
  {
    q: "What is the capital of Spain?",
    choices: ["Barcelona", "Seville", "Valencia", "Madrid"],
    answer: 3
  }
];

let currentQuestion = 0;
let lives = 3;
let highscore = 0;


const volumeSlider = document.getElementById("Volume");
const correctAudio = new Audio("correct sound.wav");
const wrongAudio = new Audio("wrong sound.wav");
const lightSwitchAudio = new Audio("lightswitch.wav");
const question = document.getElementById("questiontext");
const choices = document.querySelectorAll('.answers');
const livesElement = document.getElementById("lives");
const highscoreElement = document.getElementById("highscore");

correctAudio.volume = volumeSlider.value;
wrongAudio.volume = volumeSlider.value;
lightSwitchAudio.volume = volumeSlider.value;

//change volume of audio when slider moved
volumeSlider.addEventListener("input", () => {
  const volume = Number(volumeSlider.value);
  correctAudio.volume = volume;
  wrongAudio.volume = volume;
  lightSwitchAudio.volume = volume;
});


//restart game, goes to first question and resets lives and score
function restartGame() {
  currentQuestion = 0;
  lives = 3;
  highscore = 0;
  livesElement.textContent = "Lives: " + lives;
  highscoreElement.textContent = "Score: " + highscore;
  loadQuestion();
}
document.getElementById("restart").addEventListener("click", restartGame);

//magic color picker for theme color that i still dont get 
const colorPicker = document.getElementById("color-picker");

colorPicker.addEventListener("input", () => {
  document.documentElement.style.setProperty("--main-color", colorPicker.value);
});


//make button have index and listen for click 
choices.forEach((choice,index) => {
  choice.addEventListener("click", (event) => {
    const selected = event.currentTarget.textContent;
    checkAnswer(index);
  });
});

//loads question/choices 
function loadQuestion() {
  //current variable easy way to get the current question object (question, choices, answer), based on currentQuestion (which is an index #)
  const current = questions[currentQuestion];
  if (!current) return;
  //finds question id in html and makes it text content into whatever current.q (the question) is
  question.textContent = current.q;
  //loops through all the choice elements and sets their text content to the corresponding choice in the current question object
  choices.forEach((choice, index) => {
    choice.textContent = current.choices[index] ?? "";
    choice.disabled = index >= current.choices.length;
  });
};

function playSound(sound) {
  sound.currentTime = 0; //makes so no delay between clicks so even rapid fire makes sound
  sound.play();
};

//check answer, goes to next question, changes lives and score in scoreboard too (ts was horrible, check again later)
function checkAnswer(selectedIndex) {
  const current = questions[currentQuestion];
  if (!current) return;
  choices.forEach((choice) => {
    choice.disabled = true;
  });
  if (selectedIndex === current.answer) {
    highscore++;
    highscoreElement.textContent = "Score: " + highscore;
    playSound(correctAudio);
    
  } else {
    lives--;
    livesElement.textContent = "Lives: " + lives;
    playSound(wrongAudio);
  }
  if (lives <= 0) {
    question.textContent = "Game Over";
    return;
  } 
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  }
  else {
    question.textContent = `You Win! Final Score: ${highscore}`;
  }
}

const lightSwitch = document.getElementById("lightswitch");

lightSwitch.addEventListener("click", () => {
  playSound(lightSwitchAudio);

  if (lightSwitch.textContent === "On") {
    lightSwitch.textContent = "Off";
    lightSwitch.style.backgroundColor = "black";
    document.body.style.backgroundColor = "black";
  } else {
    lightSwitch.textContent = "On";
    lightSwitch.style.backgroundColor = "red";
    document.body.style.backgroundColor = "white";
  }
});


//magic color picker for background color that i also dont get 
const pagecolor = document.getElementById("lightswitch");

pagecolor.addEventListener("input", () => {
  document.documentElement.style.setProperty("--background-color", pagecolor.value);
  
});
loadQuestion();