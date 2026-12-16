const cards = [
  {
    question: "What is a variable in Python?",
    answer: "A variable is a name that refers to a value.",
    explanation: "Use = to assign a value to a name. For example, age = 25 makes age refer to the number 25.",
  },
  {
    question: "What does this code print?",
    code: "age = 25\nprint(age)",
    answer: "25",
    explanation: "The name age refers to 25. print(age) displays that value.",
  },
  {
    question: "What does print() do in Python?",
    answer: "It displays output.",
    explanation: "Pass a value to print() to display it. For example, print(7) displays 7.",
  },
  {
    question: "What does this code print?",
    code: "score = 3\nscore = 8\nprint(score)",
    answer: "8",
    explanation: "Assigning 8 to score replaces its earlier value of 3. print(score) displays the current value, 8.",
  },
  {
    question: "What are int, float, str, and bool?",
    answer: "Four basic Python data types.",
    explanation: "int represents whole numbers such as 7; float represents floating-point numbers such as 2.5; str represents text such as 'hello'; bool represents True or False.",
  },
  {
    question: "What does this code print?",
    code: "name = 'Ada'\nprint('Hello, ' + name)",
    answer: "Hello, Ada",
    explanation: "The + operator joins strings. Quotes mark the text in the code but are not part of the printed output.",
  },
  {
    question: "How is a list different from a string?",
    answer: "A list holds items; a string holds text.",
    explanation: "A list such as [10, 20, 30] is an ordered collection whose items you can change. A string such as 'hello' is a sequence of characters that cannot be changed in place. Both use indexes starting at 0.",
  },
  {
    question: "What does this code print?",
    code: "numbers = [10, 20, 30]\nprint(numbers[0])\nprint(len(numbers))",
    answer: "10\n3",
    explanation: "Index 0 selects the first item, 10. len(numbers) returns the number of items, 3. Each print() call writes a separate line.",
  },
  {
    question: "What do if and else do?",
    answer: "They choose which block of code runs.",
    explanation: "If the condition is true, Python runs the indented if block. Otherwise, it runs the else block, if one exists. A colon starts each block, and indentation groups its statements.",
  },
  {
    question: "What does this code print?",
    code: "age = 16\nif age >= 18:\n    print('Adult')\nelse:\n    print('Under 18')",
    answer: "Under 18",
    explanation: "16 >= 18 is False, so Python skips the if block and runs the else block.",
  },
  {
    question: "What is the difference between = and ==?",
    answer: "= assigns a value; == compares values.",
    explanation: "score = 5 assigns 5 to score. score == 5 checks whether score equals 5 and produces True or False. Use ==, not =, when testing equality in a condition.",
  },
  {
    question: "What does this code print?",
    code: "score = 7\nif score >= 9:\n    print('Excellent')\nelif score >= 5:\n    print('Pass')\nelse:\n    print('Try again')",
    answer: "Pass",
    explanation: "The first condition is false, but 7 >= 5 is true. Python runs that elif block and skips the remaining branches.",
  },
  {
    question: "What does a for loop do?",
    answer: "It repeats a block once for each item.",
    explanation: "A for loop visits items in an iterable, such as a list or a range. The loop variable refers to the current item, and the indented block runs for that item.",
  },
  {
    question: "What does this code print?",
    code: "for number in range(3):\n    print(number)",
    answer: "0\n1\n2",
    explanation: "range(3) produces 0, 1, and 2: it starts at 0 and stops before 3. Each value is printed on its own line.",
  },
  {
    question: "What does a while loop do?",
    answer: "It repeats while its condition is true.",
    explanation: "Python checks the condition before each repetition, so the block might never run. Make sure the condition can become false when the loop should stop; otherwise, it may run forever.",
  },
  {
    question: "What does this code print?",
    code: "count = 1\nwhile count <= 3:\n    print(count)\n    count = count + 1",
    answer: "1\n2\n3",
    explanation: "Each repetition prints count and then increases it by 1. When count becomes 4, count <= 3 is false and the loop stops.",
  },
];

const question = document.getElementById("question");
const answer = document.getElementById("answer");
const flipButton = document.getElementById("flip-button");
const questionText = document.getElementById("question-text");
const questionCodeBlock = document.getElementById("question-code-block");
const questionCode = document.getElementById("question-code");
const answerText = document.getElementById("answer-text");
const answerExplanation = document.getElementById("answer-explanation");
const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const cardPosition = document.getElementById("card-position");
let currentIndex = 0;

function renderCard() {
  const card = cards[currentIndex];
  questionText.textContent = card.question;
  questionCodeBlock.hidden = !card.code;
  questionCode.textContent = card.code || "";
  answerText.textContent = card.answer;
  answerText.classList.toggle("code-output", Boolean(card.code));
  answerExplanation.textContent = card.explanation;
  question.hidden = false;
  answer.hidden = true;
  flipButton.textContent = "Show answer";
  previousButton.disabled = currentIndex === 0;
  nextButton.disabled = currentIndex === cards.length - 1;
  cardPosition.textContent = `Card ${currentIndex + 1} of ${cards.length}`;
}

flipButton.addEventListener("click", () => {
  const showAnswer = answer.hidden;
  question.hidden = showAnswer;
  answer.hidden = !showAnswer;
  flipButton.textContent = showAnswer ? "Show question" : "Show answer";
});

previousButton.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex -= 1;
    renderCard();
  }
});

nextButton.addEventListener("click", () => {
  if (currentIndex < cards.length - 1) {
    currentIndex += 1;
    renderCard();
  }
});

renderCard();
