const questions = [
  {
    "question": "Q.1 Count the 'F's in this sentence: \"Finished files are the result of years of scientific study combined with the experience of years.\"",
    "options": ["3", "4", "5", "6"],
    "answer": "6"
  },
  {
    "question": "Q.2 Which line is longer?",
    "options": ["Top line", "Bottom line", "Neither, they are identical", "The border around the question"],
    "answer": "Neither, they are identical"
  },
  {
    "question": "Q.3 Click the smallest number.",
    "options": ["0.5", "-100", "1/10", "0"],
    "answer": "-100"
  },
  {
    "question": "Q.4 Press the 'A' button.",
    "options": ["B", "C", "D", "E"],
    "answer": "KEY_A"
  },
  {
    "question": "Q.5 What is the 3rd word in this question?",
    "options": ["is", "the", "3rd", "word"],
    "answer": "the"
  },
  {
    "question": "Q.6 Move the slider to 100%. (Timer: 10s)",
    "options": ["Drag slider", "Click 99%", "Click 100 in prompt", "Wait"],
    "answer": "Click 100 in prompt"
  },
  {
    "question": "Q.7 Highlight the secret password hidden on this page.",
    "options": ["Hint", "Reveal", "Give up", "Password"],
    "answer": "HIGHLIGHT_TEXT"
  },
  {
    "question": "Q.8 Turn the volume down to pass.",
    "options": ["Mute", "0%", "Quiet", "Silence"],
    "answer": "DRAG_SLIDER_OFF"
  },
  {
    "question": "Q.9 Wait until the button turns green, then click it. (Timer: 8s)",
    "options": ["Red", "Yellow", "Blue", "Purple"],
    "answer": "Click 'green' in prompt"
  },
  {
    "question": "Q.10 Close the popup to continue.",
    "options": ["OK", "Cancel", "X", "Ignore"],
    "answer": "DRAG_POPUP_OFF"
  },
  {
    "question": "Q.11 Click the button that was in the bottom-left corner on the previous question.",
    "options": ["Top-left", "Top-right", "Bottom-left", "Bottom-right"],
    "answer": "Bottom-left"
  },
  {
    "question": "Q.12 Do NOT move your mouse for 5 seconds. (Timer: 5s)",
    "options": ["FREE SKIP", "Click here", "Move mouse", "Wait"],
    "answer": "DO_NOTHING"
  },
  {
    "question": "Q.13 Which button is slightly different?",
    "options": ["Square 1", "Square 2", "Square 3", "Square 4"],
    "answer": "Square 4"
  },
  {
    "question": "Q.14 Quickly click the buttons in alphabetical order: D, A, C, B. (Timer: 6s)",
    "options": ["D", "A", "C", "B"],
    "answer": "A, B, C, D"
  },
  {
    "question": "Q.15 Double-click the invisible button.",
    "options": ["Top-left", "Center", "Bottom-right", "Press Tab + Enter"],
    "answer": "TAB_ENTER"
  },
  {
    "question": "Q.16 Solve: 8 ÷ 2(2 + 2)",
    "options": ["1", "16", "4", "Error"],
    "answer": "16"
  },
  {
    "question": "Q.17 Find the real 'Finish' button.",
    "options": ["Finish 1", "Finish 2", "Finish 3", "Finish 12"],
    "answer": "Finish 12"
  },
  {
    "question": "Q.18 Remember the order from Q.14? Click the 3rd letter you pressed.",
    "options": ["A", "B", "C", "D"],
    "answer": "C"
  },
  {
    "question": "Q.19 Break the padlock. (Timer: 10s)",
    "options": ["0-0-0", "1-2-3", "0-1-9", "9-1-1"],
    "answer": "0-1-9"
  },
  {
    "question": "Q.20 Press the button to win.",
    "options": ["WIN", "LOSE", "RETRY", "QUIT"],
    "answer": "TAB_SPACE"
  }
];

let currentQuestion =0;
let lives = 3;
let skips = 3;
let highscore = 0;