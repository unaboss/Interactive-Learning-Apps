export default {
  "id": "conditional-statements",
  "title": "Conditional Statements",
  "theme": 1,
  "banks": [
    {
      "name": "Basic Direction",
      "sets": [
        {
          "vars": {
            "p": "a>0",
            "q": "a=0",
            "r": "a<1",
            "s": "a=1"
          },
          "items": [
            {
              "english": "If a is greater than 0 then a is less than 1.",
              "correct": "p \\to r",
              "distractors": [
                "r \\to p",
                "p \\leftrightarrow r",
                "p \\land r"
              ],
              "feedback": "\"If p then q\" is p → q. The distractor r → p reverses the direction. The biconditional would require both directions."
            },
            {
              "english": "a is equal to 0 only if a is not equal to 1.",
              "correct": "q \\to \\sim s",
              "distractors": [
                "\\sim s \\to q",
                "q \\leftrightarrow \\sim s",
                "\\sim q \\to s"
              ],
              "feedback": "\"A only if B\" means A → B. So q → ∼s. The distractor ∼s → q would reverse direction."
            },
            {
              "english": "a is not less than 1 if a is equal to 1.",
              "correct": "s \\to \\sim r",
              "distractors": [
                "\\sim r \\to s",
                "r \\to s",
                "s \\leftrightarrow \\sim r"
              ],
              "feedback": "\"B if A\" means A → B. Here A is \"a=1\", B is \"a is not less than 1\". So s → ∼r."
            },
            {
              "english": "a equals 1 whenever a equals 0.",
              "correct": "q \\to s",
              "distractors": [
                "s \\to q",
                "q \\leftrightarrow s",
                "q \\land s"
              ],
              "feedback": "\"B whenever A\" means A → B. So q → s."
            },
            {
              "english": "The condition that a>0 implies that a<1.",
              "correct": "p \\to r",
              "distractors": [
                "r \\to p",
                "\\sim p \\to r",
                "p \\leftrightarrow r"
              ],
              "feedback": "\"A implies B\" is A → B. Here p → r. The distractor ∼p → r would mean \"if a≤0 then a<1\"."
            },
            {
              "english": "a<1 is implied by a>0.",
              "correct": "p \\to r",
              "distractors": [
                "r \\to p",
                "p \\leftrightarrow r",
                "\\sim p \\to \\sim r"
              ],
              "feedback": "\"B is implied by A\" means A → B. So p → r. The distractor r → p reverses direction."
            },
            {
              "english": "If a is not greater than 0 then a equals 0.",
              "correct": "\\sim p \\to q",
              "distractors": [
                "q \\to \\sim p",
                "\\sim p \\leftrightarrow q",
                "p \\to \\sim q"
              ],
              "feedback": "With negation: \"if not p then q\" gives ∼p → q. The distractor q → ∼p reverses direction."
            },
            {
              "english": "a equals 0 only if a is not less than 1.",
              "correct": "q \\to \\sim r",
              "distractors": [
                "\\sim r \\to q",
                "q \\to r",
                "\\sim q \\to \\sim r"
              ],
              "feedback": "\"A only if B\" is A → B. Here q → ∼r. The distractor q → r would mean \"a=0 only if a<1\"."
            }
          ]
        },
        {
          "vars": {
            "p": "n even",
            "q": "n>5",
            "r": "n divisible by 4",
            "s": "n<0"
          },
          "items": [
            {
              "english": "If n is even then n is greater than 5.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "\\sim p \\to q"
              ],
              "feedback": "\"If A then B\" is A → B. So p → q. The distractor ∼p → q would mean \"if n is odd then n>5\"."
            },
            {
              "english": "n is even only if n is divisible by 4.",
              "correct": "p \\to r",
              "distractors": [
                "r \\to p",
                "p \\leftrightarrow r",
                "p \\to \\sim r"
              ],
              "feedback": "\"A only if B\" is A → B. So p → r. The distractor r → p is a different claim (though actually true)."
            },
            {
              "english": "n is less than 0 if n is not greater than 5.",
              "correct": "\\sim q \\to s",
              "distractors": [
                "s \\to \\sim q",
                "q \\to s",
                "\\sim q \\leftrightarrow s"
              ],
              "feedback": "\"B if A\" means A → B. Here A is ∼q, B is s. So ∼q → s."
            },
            {
              "english": "n>5 whenever n is even.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"B whenever A\" means A → B. So p → q."
            },
            {
              "english": "n divisible by 4 implies that n is even.",
              "correct": "r \\to p",
              "distractors": [
                "p \\to r",
                "r \\leftrightarrow p",
                "\\sim r \\to p"
              ],
              "feedback": "\"A implies B\" is A → B. Here r → p. The distractor p → r reverses direction."
            },
            {
              "english": "n<0 is implied by n not being even.",
              "correct": "\\sim p \\to s",
              "distractors": [
                "s \\to \\sim p",
                "\\sim p \\leftrightarrow s",
                "p \\to \\sim s"
              ],
              "feedback": "\"B is implied by A\" means A → B. So ∼p → s."
            }
          ]
        },
        {
          "vars": {
            "p": "pass exam",
            "q": "pass course",
            "r": "attend lectures",
            "s": "submit assignments"
          },
          "items": [
            {
              "english": "If the student passes the exam then the student passes the course.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"If A then B\" is A → B. So p → q."
            },
            {
              "english": "The student passes the course only if the student passes the exam.",
              "correct": "q \\to p",
              "distractors": [
                "p \\to q",
                "q \\leftrightarrow p",
                "\\sim q \\to p"
              ],
              "feedback": "\"A only if B\" means A → B. So q → p. Notice \"only if\" reverses direction from \"if\"."
            },
            {
              "english": "The student passes the exam if the student attends lectures.",
              "correct": "r \\to p",
              "distractors": [
                "p \\to r",
                "r \\leftrightarrow p",
                "r \\land p"
              ],
              "feedback": "\"B if A\" means A → B. So r → p. English order is reversed from logical order."
            },
            {
              "english": "The student attends lectures whenever the student submits assignments.",
              "correct": "s \\to r",
              "distractors": [
                "r \\to s",
                "s \\leftrightarrow r",
                "s \\lor r"
              ],
              "feedback": "\"B whenever A\" means A → B. So s → r."
            },
            {
              "english": "Submitting assignments implies attending lectures.",
              "correct": "s \\to r",
              "distractors": [
                "r \\to s",
                "s \\leftrightarrow r",
                "\\sim s \\to r"
              ],
              "feedback": "\"A implies B\" is A → B. So s → r."
            },
            {
              "english": "Passing the course is implied by submitting assignments.",
              "correct": "s \\to q",
              "distractors": [
                "q \\to s",
                "s \\leftrightarrow q",
                "\\sim s \\to \\sim q"
              ],
              "feedback": "\"B is implied by A\" means A → B. So s → q."
            },
            {
              "english": "If the student does not attend lectures then the student does not pass the exam.",
              "correct": "\\sim r \\to \\sim p",
              "distractors": [
                "\\sim p \\to \\sim r",
                "r \\to p",
                "\\sim r \\leftrightarrow \\sim p"
              ],
              "feedback": "With negation: \"if not A then not B\" is ∼A → ∼B. This is the inverse of r → p."
            }
          ]
        },
        {
          "vars": {
            "p": "card is red",
            "q": "card is a heart",
            "r": "card is a face card",
            "s": "card is an ace"
          },
          "items": [
            {
              "english": "If the card is a heart then the card is red.",
              "correct": "q \\to p",
              "distractors": [
                "p \\to q",
                "q \\leftrightarrow p",
                "\\sim q \\to p"
              ],
              "feedback": "\"If A then B\" is A → B. So q → p."
            },
            {
              "english": "The card is red only if the card is a heart.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\to \\sim q"
              ],
              "feedback": "\"A only if B\" is A → B. So p → q."
            },
            {
              "english": "The card is an ace if the card is a heart.",
              "correct": "q \\to s",
              "distractors": [
                "s \\to q",
                "q \\leftrightarrow s",
                "q \\land s"
              ],
              "feedback": "\"B if A\" means A → B. So q → s."
            },
            {
              "english": "The card is a face card whenever the card is an ace.",
              "correct": "s \\to r",
              "distractors": [
                "r \\to s",
                "s \\leftrightarrow r",
                "r \\land s"
              ],
              "feedback": "\"B whenever A\" means A → B. So s → r."
            },
            {
              "english": "Being a heart implies being red.",
              "correct": "q \\to p",
              "distractors": [
                "p \\to q",
                "q \\leftrightarrow p",
                "\\sim q \\to \\sim p"
              ],
              "feedback": "\"A implies B\" is A → B. So q → p."
            },
            {
              "english": "Being an ace is implied by being a face card.",
              "correct": "r \\to s",
              "distractors": [
                "s \\to r",
                "r \\leftrightarrow s",
                "\\sim r \\to s"
              ],
              "feedback": "\"B is implied by A\" means A → B. So r → s."
            },
            {
              "english": "The card is not an ace only if the card is not red.",
              "correct": "\\sim s \\to \\sim p",
              "distractors": [
                "\\sim p \\to \\sim s",
                "s \\to p",
                "\\sim s \\leftrightarrow \\sim p"
              ],
              "feedback": "\"A only if B\" is A → B. So ∼s → ∼p."
            }
          ]
        },
        {
          "vars": {
            "p": "it rains",
            "q": "ground is wet",
            "r": "it is windy",
            "s": "temperature drops"
          },
          "items": [
            {
              "english": "If it rains then the ground is wet.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"If A then B\" is A → B. The classic example of a conditional."
            },
            {
              "english": "The ground is wet only if it rains.",
              "correct": "q \\to p",
              "distractors": [
                "p \\to q",
                "q \\leftrightarrow p",
                "\\sim q \\to p"
              ],
              "feedback": "\"A only if B\" means A → B. So q → p. \"Only if\" vs \"if\" go opposite directions."
            },
            {
              "english": "It is windy if it rains.",
              "correct": "p \\to r",
              "distractors": [
                "r \\to p",
                "p \\leftrightarrow r",
                "p \\land r"
              ],
              "feedback": "\"B if A\" means A → B. So p → r."
            },
            {
              "english": "The temperature drops whenever it is windy.",
              "correct": "r \\to s",
              "distractors": [
                "s \\to r",
                "r \\leftrightarrow s",
                "r \\lor s"
              ],
              "feedback": "\"B whenever A\" means A → B. So r → s."
            },
            {
              "english": "Rain implies that the ground is wet.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "\\sim p \\to q"
              ],
              "feedback": "\"A implies B\" is A → B. So p → q."
            },
            {
              "english": "The temperature dropping is implied by it raining.",
              "correct": "p \\to s",
              "distractors": [
                "s \\to p",
                "p \\leftrightarrow s",
                "\\sim p \\to \\sim s"
              ],
              "feedback": "\"B is implied by A\" means A → B. So p → s."
            },
            {
              "english": "If it does not rain then the ground is not wet.",
              "correct": "\\sim p \\to \\sim q",
              "distractors": [
                "\\sim q \\to \\sim p",
                "p \\to q",
                "\\sim p \\leftrightarrow \\sim q"
              ],
              "feedback": "\"If not A then not B\" is ∼A → ∼B. This is the inverse of p → q."
            },
            {
              "english": "It rains only if the ground is not already wet.",
              "correct": "p \\to \\sim q",
              "distractors": [
                "\\sim q \\to p",
                "p \\leftrightarrow \\sim q",
                "\\sim p \\to q"
              ],
              "feedback": "\"A only if B\" is A → B. Here B is ∼q. So p → ∼q."
            }
          ]
        },
        {
          "vars": {
            "p": "shape is a square",
            "q": "shape is a rectangle",
            "r": "shape is a rhombus",
            "s": "shape has equal sides"
          },
          "items": [
            {
              "english": "If the shape is a square then it is a rectangle.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"If A then B\" is A → B. Every square is a rectangle."
            },
            {
              "english": "The shape is a rectangle only if it is a square.",
              "correct": "q \\to p",
              "distractors": [
                "p \\to q",
                "q \\leftrightarrow p",
                "\\sim q \\to p"
              ],
              "feedback": "\"A only if B\" is A → B. So q → p. Not all rectangles are squares, but translation rule is constant."
            },
            {
              "english": "The shape has equal sides if it is a rhombus.",
              "correct": "r \\to s",
              "distractors": [
                "s \\to r",
                "r \\leftrightarrow s",
                "r \\land s"
              ],
              "feedback": "\"B if A\" means A → B. So r → s."
            },
            {
              "english": "The shape is a rhombus whenever it is a square.",
              "correct": "p \\to r",
              "distractors": [
                "r \\to p",
                "p \\leftrightarrow r",
                "p \\lor r"
              ],
              "feedback": "\"B whenever A\" means A → B. So p → r. Every square is a rhombus."
            },
            {
              "english": "Being a rectangle is implied by being a square.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "\\sim p \\to \\sim q"
              ],
              "feedback": "\"B is implied by A\" means A → B. So p → q."
            },
            {
              "english": "The shape is a square only if it has equal sides.",
              "correct": "p \\to s",
              "distractors": [
                "s \\to p",
                "p \\leftrightarrow s",
                "p \\to \\sim s"
              ],
              "feedback": "\"A only if B\" is A → B. So p → s. Squares have equal sides by definition."
            },
            {
              "english": "If the shape does not have equal sides then it is not a square.",
              "correct": "\\sim s \\to \\sim p",
              "distractors": [
                "\\sim p \\to \\sim s",
                "s \\to p",
                "\\sim s \\leftrightarrow \\sim p"
              ],
              "feedback": "\"If not A then not B\" is ∼A → ∼B. This is the contrapositive of p → s."
            }
          ]
        },
        {
          "vars": {
            "p": "animal is a dog",
            "q": "animal is a mammal",
            "r": "animal has wings",
            "s": "animal can fly"
          },
          "items": [
            {
              "english": "If the animal is a dog then the animal is a mammal.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"If A then B\" is A → B. So p → q."
            },
            {
              "english": "The animal is a mammal only if it is a dog.",
              "correct": "q \\to p",
              "distractors": [
                "p \\to q",
                "q \\leftrightarrow p",
                "\\sim q \\to p"
              ],
              "feedback": "\"A only if B\" is A → B. So q → p. False claim, correct translation."
            },
            {
              "english": "The animal can fly if it has wings.",
              "correct": "r \\to s",
              "distractors": [
                "s \\to r",
                "r \\leftrightarrow s",
                "r \\land s"
              ],
              "feedback": "\"B if A\" means A → B. So r → s."
            },
            {
              "english": "The animal has wings whenever it can fly.",
              "correct": "s \\to r",
              "distractors": [
                "r \\to s",
                "s \\leftrightarrow r",
                "\\sim s \\to r"
              ],
              "feedback": "\"B whenever A\" means A → B. So s → r."
            },
            {
              "english": "Being a dog implies being a mammal.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "\\sim p \\to \\sim q"
              ],
              "feedback": "\"A implies B\" is A → B. So p → q."
            },
            {
              "english": "Having wings is implied by being able to fly.",
              "correct": "s \\to r",
              "distractors": [
                "r \\to s",
                "s \\leftrightarrow r",
                "\\sim s \\to \\sim r"
              ],
              "feedback": "\"B is implied by A\" means A → B. So s → r."
            },
            {
              "english": "If the animal is not a mammal then it cannot fly.",
              "correct": "\\sim q \\to \\sim s",
              "distractors": [
                "\\sim s \\to \\sim q",
                "q \\to s",
                "\\sim q \\leftrightarrow \\sim s"
              ],
              "feedback": "\"If not A then not B\" is ∼A → ∼B."
            }
          ]
        },
        {
          "vars": {
            "p": "n is prime",
            "q": "n>10",
            "r": "n=2",
            "s": "n is composite"
          },
          "items": [
            {
              "english": "If n is prime then n>10.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "\\sim p \\to q"
              ],
              "feedback": "\"If A then B\" is A → B. So p → q."
            },
            {
              "english": "n>10 only if n is prime.",
              "correct": "q \\to p",
              "distractors": [
                "p \\to q",
                "q \\leftrightarrow p",
                "q \\to \\sim p"
              ],
              "feedback": "\"A only if B\" is A → B. So q → p."
            },
            {
              "english": "n is prime if n equals 2.",
              "correct": "r \\to p",
              "distractors": [
                "p \\to r",
                "r \\leftrightarrow p",
                "r \\land p"
              ],
              "feedback": "\"B if A\" means A → B. So r → p."
            },
            {
              "english": "n is composite whenever n>10.",
              "correct": "q \\to s",
              "distractors": [
                "s \\to q",
                "q \\leftrightarrow s",
                "q \\lor s"
              ],
              "feedback": "\"B whenever A\" means A → B. So q → s."
            },
            {
              "english": "n equals 2 implies that n is prime.",
              "correct": "r \\to p",
              "distractors": [
                "p \\to r",
                "r \\leftrightarrow p",
                "\\sim r \\to \\sim p"
              ],
              "feedback": "\"A implies B\" is A → B. So r → p."
            },
            {
              "english": "Being prime is implied by n>10.",
              "correct": "q \\to p",
              "distractors": [
                "p \\to q",
                "q \\leftrightarrow p",
                "\\sim q \\to p"
              ],
              "feedback": "\"B is implied by A\" means A → B. So q → p."
            },
            {
              "english": "n is not prime only if n is not equal to 2.",
              "correct": "\\sim p \\to \\sim r",
              "distractors": [
                "\\sim r \\to \\sim p",
                "p \\to r",
                "\\sim p \\leftrightarrow \\sim r"
              ],
              "feedback": "\"A only if B\" is A → B. With negations: ∼p → ∼r."
            },
            {
              "english": "If n is not equal to 2 then n is not prime.",
              "correct": "\\sim r \\to \\sim p",
              "distractors": [
                "\\sim p \\to \\sim r",
                "r \\to p",
                "\\sim r \\leftrightarrow \\sim p"
              ],
              "feedback": "\"If not A then not B\" is ∼A → ∼B. The inverse of r → p."
            }
          ]
        },
        {
          "vars": {
            "p": "grade is A",
            "q": "grade above 80%",
            "r": "student studied",
            "s": "student attended class"
          },
          "items": [
            {
              "english": "If the grade is A then the grade is above 80%.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"If A then B\" is A → B. So p → q."
            },
            {
              "english": "The student studies only if the student attends class.",
              "correct": "r \\to s",
              "distractors": [
                "s \\to r",
                "r \\leftrightarrow s",
                "\\sim r \\to s"
              ],
              "feedback": "\"A only if B\" is A → B. So r → s."
            },
            {
              "english": "The student gets above 80% if the student studies.",
              "correct": "r \\to q",
              "distractors": [
                "q \\to r",
                "r \\leftrightarrow q",
                "r \\land q"
              ],
              "feedback": "\"B if A\" means A → B. So r → q."
            },
            {
              "english": "The student attends class whenever the student studies.",
              "correct": "r \\to s",
              "distractors": [
                "s \\to r",
                "r \\leftrightarrow s",
                "r \\lor s"
              ],
              "feedback": "\"B whenever A\" means A → B. So r → s."
            },
            {
              "english": "Getting an A implies getting above 80%.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "\\sim p \\to q"
              ],
              "feedback": "\"A implies B\" is A → B. So p → q."
            },
            {
              "english": "Getting above 80% is implied by getting an A.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "\\sim p \\to \\sim q"
              ],
              "feedback": "\"B is implied by A\" means A → B. So p → q. Same as \"A implies B\"."
            }
          ]
        },
        {
          "vars": {
            "p": "code compiles",
            "q": "code runs",
            "r": "all tests pass",
            "s": "code has bugs"
          },
          "items": [
            {
              "english": "If the code compiles then the code runs.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"If A then B\" is A → B. So p → q."
            },
            {
              "english": "The code runs only if all tests pass.",
              "correct": "q \\to r",
              "distractors": [
                "r \\to q",
                "q \\leftrightarrow r",
                "\\sim q \\to r"
              ],
              "feedback": "\"A only if B\" is A → B. So q → r."
            },
            {
              "english": "All tests pass if the code runs.",
              "correct": "q \\to r",
              "distractors": [
                "r \\to q",
                "q \\leftrightarrow r",
                "q \\land r"
              ],
              "feedback": "\"B if A\" means A → B. So q → r. \"B if A\" and \"A only if B\" give the same translation!"
            },
            {
              "english": "The code has bugs whenever all tests do not pass.",
              "correct": "\\sim r \\to s",
              "distractors": [
                "s \\to \\sim r",
                "\\sim r \\leftrightarrow s",
                "r \\to \\sim s"
              ],
              "feedback": "\"B whenever A\" means A → B. So ∼r → s."
            },
            {
              "english": "Compiling implies running.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "\\sim p \\to \\sim q"
              ],
              "feedback": "\"A implies B\" is A → B. So p → q."
            },
            {
              "english": "All tests passing is implied by the code compiling.",
              "correct": "p \\to r",
              "distractors": [
                "r \\to p",
                "p \\leftrightarrow r",
                "\\sim p \\to \\sim r"
              ],
              "feedback": "\"B is implied by A\" means A → B. So p → r."
            },
            {
              "english": "If the code does not compile then the code has bugs.",
              "correct": "\\sim p \\to s",
              "distractors": [
                "s \\to \\sim p",
                "\\sim p \\leftrightarrow s",
                "p \\to \\sim s"
              ],
              "feedback": "\"If not A then B\" is ∼A → B. So ∼p → s."
            }
          ]
        }
      ]
    },
    {
      "name": "Necessary & Sufficient",
      "sets": [
        {
          "vars": {
            "p": "n is prime",
            "q": "n is odd",
            "r": "n=2",
            "s": "n>2"
          },
          "items": [
            {
              "english": "Being odd is necessary for n to be prime.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "\\sim p \\to q"
              ],
              "feedback": "\"A is necessary for B\" means B → A. So \"odd necessary for prime\" = prime → odd = p → q. Necessary conditions go on the right."
            },
            {
              "english": "Being prime is sufficient for n to be odd.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. So p → q. Sufficient conditions go on the left."
            },
            {
              "english": "n>2 is necessary for n to be prime.",
              "correct": "p \\to s",
              "distractors": [
                "s \\to p",
                "p \\leftrightarrow s",
                "\\sim p \\to \\sim s"
              ],
              "feedback": "\"A is necessary for B\" means B → A. So p → s."
            },
            {
              "english": "n=2 is sufficient for n to be prime.",
              "correct": "r \\to p",
              "distractors": [
                "p \\to r",
                "r \\leftrightarrow p",
                "\\sim r \\to p"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. So r → p. Since 2 is prime, this is true."
            },
            {
              "english": "n being prime is necessary and sufficient for n=2.",
              "correct": "p \\leftrightarrow r",
              "distractors": [
                "p \\to r",
                "r \\to p",
                "p \\land r"
              ],
              "feedback": "\"A is necessary and sufficient for B\" means A ↔ B. The distractor p → r is only one direction."
            },
            {
              "english": "It is sufficient that n>2 for n to be odd.",
              "correct": "s \\to q",
              "distractors": [
                "q \\to s",
                "s \\leftrightarrow q",
                "s \\land q"
              ],
              "feedback": "\"It is sufficient that A for B\" means A → B. So s → q."
            },
            {
              "english": "For n to be prime, it is necessary that n is odd.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "\\sim p \\to \\sim q"
              ],
              "feedback": "\"For B, it is necessary that A\" means B → A. So p → q."
            },
            {
              "english": "n being odd is necessary for n not being equal to 2.",
              "correct": "\\sim r \\to q",
              "distractors": [
                "q \\to \\sim r",
                "\\sim r \\leftrightarrow q",
                "r \\to q"
              ],
              "feedback": "\"A is necessary for B\" means B → A. Here B is ∼r, A is q. So ∼r → q."
            }
          ]
        },
        {
          "vars": {
            "p": "f is differentiable at c",
            "q": "f is continuous at c",
            "r": "limit exists",
            "s": "f(c) is defined"
          },
          "items": [
            {
              "english": "f being continuous at c is necessary for f to be differentiable at c.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\lor q"
              ],
              "feedback": "\"A is necessary for B\" means B → A. So p → q. True theorem: differentiability ⇒ continuity."
            },
            {
              "english": "f being differentiable at c is sufficient for f to be continuous at c.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "\\sim p \\to \\sim q"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. So p → q."
            },
            {
              "english": "The limit existing is necessary for f to be differentiable at c.",
              "correct": "p \\to r",
              "distractors": [
                "r \\to p",
                "p \\leftrightarrow r",
                "\\sim p \\to r"
              ],
              "feedback": "\"A is necessary for B\" means B → A. So p → r."
            },
            {
              "english": "f(c) being defined is necessary and sufficient for the limit to exist.",
              "correct": "s \\leftrightarrow r",
              "distractors": [
                "s \\to r",
                "r \\to s",
                "s \\land r"
              ],
              "feedback": "\"A is necessary and sufficient for B\" means A ↔ B."
            },
            {
              "english": "It is sufficient that the limit exists for f to be continuous at c.",
              "correct": "r \\to q",
              "distractors": [
                "q \\to r",
                "r \\leftrightarrow q",
                "\\sim r \\to q"
              ],
              "feedback": "\"It is sufficient that A for B\" means A → B. So r → q."
            },
            {
              "english": "For f to be differentiable at c, it is necessary that f(c) is defined.",
              "correct": "p \\to s",
              "distractors": [
                "s \\to p",
                "p \\leftrightarrow s",
                "\\sim p \\to \\sim s"
              ],
              "feedback": "\"For B, it is necessary that A\" means B → A. So p → s."
            },
            {
              "english": "f being continuous at c is necessary for the limit to exist.",
              "correct": "r \\to q",
              "distractors": [
                "q \\to r",
                "r \\leftrightarrow q",
                "r \\land q"
              ],
              "feedback": "\"A is necessary for B\" means B → A. So r → q."
            },
            {
              "english": "f being differentiable at c is sufficient and necessary for f being continuous at c.",
              "correct": "p \\leftrightarrow q",
              "distractors": [
                "p \\to q",
                "q \\to p",
                "p \\lor q"
              ],
              "feedback": "\"A is sufficient and necessary for B\" means A ↔ B."
            }
          ]
        },
        {
          "vars": {
            "p": "cake rises",
            "q": "yeast is added",
            "r": "oven is preheated",
            "s": "ingredients measured"
          },
          "items": [
            {
              "english": "Adding yeast is sufficient for the cake to rise.",
              "correct": "q \\to p",
              "distractors": [
                "p \\to q",
                "q \\leftrightarrow p",
                "p \\land q"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. So q → p. The distractor p → q would mean yeast is necessary for rising."
            },
            {
              "english": "Preheating the oven is necessary for the cake to rise.",
              "correct": "p \\to r",
              "distractors": [
                "r \\to p",
                "p \\leftrightarrow r",
                "\\sim p \\to r"
              ],
              "feedback": "\"A is necessary for B\" means B → A. So p → r."
            },
            {
              "english": "Measuring ingredients is necessary and sufficient for the cake to rise.",
              "correct": "s \\leftrightarrow p",
              "distractors": [
                "s \\to p",
                "p \\to s",
                "s \\land p"
              ],
              "feedback": "\"A is necessary and sufficient for B\" means A ↔ B."
            },
            {
              "english": "It is sufficient that yeast is added for the oven to be preheated.",
              "correct": "q \\to r",
              "distractors": [
                "r \\to q",
                "q \\leftrightarrow r",
                "r \\land q"
              ],
              "feedback": "\"It is sufficient that A for B\" means A → B. So q → r."
            },
            {
              "english": "For the cake to rise, it is necessary that ingredients are measured.",
              "correct": "p \\to s",
              "distractors": [
                "s \\to p",
                "p \\leftrightarrow s",
                "\\sim p \\to s"
              ],
              "feedback": "\"For B, it is necessary that A\" means B → A. So p → s."
            },
            {
              "english": "Adding yeast is necessary for the cake not to fail to rise.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "\\sim p \\to q"
              ],
              "feedback": "\"A is necessary for B\" means B → A. B is \"cake not failing to rise\" = p. So p → q."
            },
            {
              "english": "Yeast and oven preheating are each necessary for the cake to rise.",
              "correct": "p \\to (q \\land r)",
              "distractors": [
                "(q \\land r) \\to p",
                "p \\leftrightarrow (q \\land r)",
                "p \\to (q \\lor r)"
              ],
              "feedback": "Two conditions each necessary for B means B → (A₁ ∧ A₂). So p → (q ∧ r)."
            }
          ]
        },
        {
          "vars": {
            "p": "team wins",
            "q": "team scores more points",
            "r": "team trains",
            "s": "team has strategy"
          },
          "items": [
            {
              "english": "Scoring more points is necessary to win.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"A is necessary for B\" means B → A. So p → q."
            },
            {
              "english": "Having a strategy is sufficient to win.",
              "correct": "s \\to p",
              "distractors": [
                "p \\to s",
                "s \\leftrightarrow p",
                "p \\land s"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. So s → p."
            },
            {
              "english": "Training is necessary and sufficient for winning.",
              "correct": "p \\leftrightarrow r",
              "distractors": [
                "p \\to r",
                "r \\to p",
                "p \\land r"
              ],
              "feedback": "\"A is necessary and sufficient for B\" means A ↔ B."
            },
            {
              "english": "For winning, it is sufficient that the team has a strategy.",
              "correct": "s \\to p",
              "distractors": [
                "p \\to s",
                "s \\leftrightarrow p",
                "\\sim s \\to p"
              ],
              "feedback": "\"For B, it is sufficient that A\" means A → B. So s → p."
            },
            {
              "english": "It is necessary that the team scores more points to win.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"It is necessary that A for B\" means B → A. So p → q."
            },
            {
              "english": "Training is necessary for the team not to lose.",
              "correct": "p \\to r",
              "distractors": [
                "r \\to p",
                "p \\leftrightarrow r",
                "\\sim p \\to r"
              ],
              "feedback": "\"A is necessary for B\" means B → A. B is \"not losing\" = p. So p → r."
            },
            {
              "english": "Having a strategy is sufficient for scoring more points.",
              "correct": "s \\to q",
              "distractors": [
                "q \\to s",
                "s \\leftrightarrow q",
                "\\sim s \\to q"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. So s → q."
            }
          ]
        },
        {
          "vars": {
            "p": "person exercises",
            "q": "person is healthy",
            "r": "person eats well",
            "s": "person sleeps enough"
          },
          "items": [
            {
              "english": "Exercising is necessary for being healthy.",
              "correct": "q \\to p",
              "distractors": [
                "p \\to q",
                "q \\leftrightarrow p",
                "q \\land p"
              ],
              "feedback": "\"A is necessary for B\" means B → A. So q → p."
            },
            {
              "english": "Eating well is sufficient for being healthy.",
              "correct": "r \\to q",
              "distractors": [
                "q \\to r",
                "r \\leftrightarrow q",
                "\\sim r \\to q"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. So r → q."
            },
            {
              "english": "Sleeping enough is necessary and sufficient for being healthy.",
              "correct": "s \\leftrightarrow q",
              "distractors": [
                "s \\to q",
                "q \\to s",
                "s \\land q"
              ],
              "feedback": "\"A is necessary and sufficient for B\" means A ↔ B."
            },
            {
              "english": "It is sufficient that a person eats well for the person to exercise.",
              "correct": "r \\to p",
              "distractors": [
                "p \\to r",
                "r \\leftrightarrow p",
                "r \\land p"
              ],
              "feedback": "\"It is sufficient that A for B\" means A → B. So r → p."
            },
            {
              "english": "For being healthy, it is necessary that the person sleeps enough.",
              "correct": "q \\to s",
              "distractors": [
                "s \\to q",
                "q \\leftrightarrow s",
                "\\sim q \\to s"
              ],
              "feedback": "\"For B, it is necessary that A\" means B → A. So q → s."
            },
            {
              "english": "Not exercising is sufficient for not being healthy.",
              "correct": "\\sim p \\to \\sim q",
              "distractors": [
                "\\sim q \\to \\sim p",
                "p \\to q",
                "\\sim p \\leftrightarrow \\sim q"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. ∼p → ∼q. This is the inverse of p → q."
            },
            {
              "english": "Exercising and eating well are both necessary for being healthy.",
              "correct": "q \\to (p \\land r)",
              "distractors": [
                "(p \\land r) \\to q",
                "q \\leftrightarrow (p \\land r)",
                "q \\to (p \\lor r)"
              ],
              "feedback": "Two conditions both necessary for C means C → (A ∧ B). So q → (p ∧ r)."
            }
          ]
        },
        {
          "vars": {
            "p": "car starts",
            "q": "car has fuel",
            "r": "battery is charged",
            "s": "key is turned"
          },
          "items": [
            {
              "english": "Having fuel is necessary for the car to start.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"A is necessary for B\" means B → A. So p → q."
            },
            {
              "english": "The key being turned is sufficient for the car to start.",
              "correct": "s \\to p",
              "distractors": [
                "p \\to s",
                "s \\leftrightarrow p",
                "\\sim s \\to p"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. So s → p."
            },
            {
              "english": "The battery being charged is necessary and sufficient for the car to start.",
              "correct": "r \\leftrightarrow p",
              "distractors": [
                "r \\to p",
                "p \\to r",
                "r \\land p"
              ],
              "feedback": "\"A is necessary and sufficient for B\" means A ↔ B."
            },
            {
              "english": "It is sufficient that the battery is charged for the key to be turned.",
              "correct": "r \\to s",
              "distractors": [
                "s \\to r",
                "r \\leftrightarrow s",
                "\\sim r \\to s"
              ],
              "feedback": "\"It is sufficient that A for B\" means A → B. So r → s."
            },
            {
              "english": "For the car to start, it is necessary that it has fuel.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "\\sim p \\to q"
              ],
              "feedback": "\"For B, it is necessary that A\" means B → A. So p → q."
            },
            {
              "english": "The car not having fuel is sufficient for the car not to start.",
              "correct": "\\sim q \\to \\sim p",
              "distractors": [
                "\\sim p \\to \\sim q",
                "q \\to p",
                "\\sim q \\leftrightarrow \\sim p"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. ∼q → ∼p. This is the contrapositive of p → q."
            },
            {
              "english": "Having fuel or the battery being charged is sufficient for the car to start.",
              "correct": "(q \\lor r) \\to p",
              "distractors": [
                "p \\to (q \\lor r)",
                "(q \\land r) \\to p",
                "p \\leftrightarrow (q \\lor r)"
              ],
              "feedback": "\"A or B is sufficient for C\" means (A ∨ B) → C. So (q ∨ r) → p."
            }
          ]
        },
        {
          "vars": {
            "p": "item on sale",
            "q": "item price reduced",
            "r": "item in stock",
            "s": "coupon applies"
          },
          "items": [
            {
              "english": "The price being reduced is necessary for the item to be on sale.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"A is necessary for B\" means B → A. So p → q."
            },
            {
              "english": "A coupon applying is sufficient for the price to be reduced.",
              "correct": "s \\to q",
              "distractors": [
                "q \\to s",
                "s \\leftrightarrow q",
                "\\sim s \\to q"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. So s → q."
            },
            {
              "english": "Being in stock is necessary and sufficient for being on sale.",
              "correct": "r \\leftrightarrow p",
              "distractors": [
                "r \\to p",
                "p \\to r",
                "r \\land p"
              ],
              "feedback": "\"A is necessary and sufficient for B\" means A ↔ B."
            },
            {
              "english": "It is sufficient that a coupon applies for the item to be on sale.",
              "correct": "s \\to p",
              "distractors": [
                "p \\to s",
                "s \\leftrightarrow p",
                "\\sim s \\to p"
              ],
              "feedback": "\"It is sufficient that A for B\" means A → B. So s → p."
            },
            {
              "english": "For the price to be reduced, it is necessary that the item is in stock.",
              "correct": "q \\to r",
              "distractors": [
                "r \\to q",
                "q \\leftrightarrow r",
                "\\sim q \\to r"
              ],
              "feedback": "\"For B, it is necessary that A\" means B → A. So q → r."
            },
            {
              "english": "A coupon not applying is sufficient for the item not being on sale.",
              "correct": "\\sim s \\to \\sim p",
              "distractors": [
                "\\sim p \\to \\sim s",
                "s \\to p",
                "\\sim s \\leftrightarrow \\sim p"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. ∼s → ∼p. This is the inverse of s → p."
            }
          ]
        },
        {
          "vars": {
            "p": "plant grows",
            "q": "plant gets water",
            "r": "plant gets sunlight",
            "s": "soil has nutrients"
          },
          "items": [
            {
              "english": "Getting water is necessary for the plant to grow.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"A is necessary for B\" means B → A. So p → q."
            },
            {
              "english": "Getting sunlight is sufficient for the plant to grow.",
              "correct": "r \\to p",
              "distractors": [
                "p \\to r",
                "r \\leftrightarrow p",
                "\\sim r \\to p"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. So r → p."
            },
            {
              "english": "Soil having nutrients is necessary and sufficient for growth.",
              "correct": "s \\leftrightarrow p",
              "distractors": [
                "s \\to p",
                "p \\to s",
                "s \\land p"
              ],
              "feedback": "\"A is necessary and sufficient for B\" means A ↔ B."
            },
            {
              "english": "It is sufficient that soil has nutrients for the plant to get water.",
              "correct": "s \\to q",
              "distractors": [
                "q \\to s",
                "s \\leftrightarrow q",
                "\\sim s \\to q"
              ],
              "feedback": "\"It is sufficient that A for B\" means A → B. So s → q."
            },
            {
              "english": "For the plant to get sunlight, it is necessary that the plant grows.",
              "correct": "r \\to p",
              "distractors": [
                "p \\to r",
                "r \\leftrightarrow p",
                "\\sim r \\to p"
              ],
              "feedback": "\"For B, it is necessary that A\" means B → A. So r → p."
            },
            {
              "english": "Not getting water is necessary for the plant not to grow.",
              "correct": "\\sim p \\to \\sim q",
              "distractors": [
                "\\sim q \\to \\sim p",
                "p \\to q",
                "\\sim p \\leftrightarrow \\sim q"
              ],
              "feedback": "\"A is necessary for B\" means B → A. B = ∼p, A = ∼q. So ∼p → ∼q. This is the contrapositive of q → p."
            },
            {
              "english": "Water and sunlight together are necessary and sufficient for growth.",
              "correct": "p \\leftrightarrow (q \\land r)",
              "distractors": [
                "(q \\land r) \\to p",
                "p \\to (q \\land r)",
                "p \\lor (q \\land r)"
              ],
              "feedback": "\"A and B together are necessary and sufficient for C\" means C ↔ (A ∧ B)."
            }
          ]
        },
        {
          "vars": {
            "p": "door unlocks",
            "q": "correct key used",
            "r": "alarm is off",
            "s": "code is entered"
          },
          "items": [
            {
              "english": "Using the correct key is necessary for the door to unlock.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"A is necessary for B\" means B → A. So p → q."
            },
            {
              "english": "Entering the code is sufficient for the door to unlock.",
              "correct": "s \\to p",
              "distractors": [
                "p \\to s",
                "s \\leftrightarrow p",
                "\\sim s \\to p"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. So s → p."
            },
            {
              "english": "The alarm being off is necessary and sufficient for the door to unlock.",
              "correct": "r \\leftrightarrow p",
              "distractors": [
                "r \\to p",
                "p \\to r",
                "r \\land p"
              ],
              "feedback": "\"A is necessary and sufficient for B\" means A ↔ B."
            },
            {
              "english": "It is sufficient that correct key is used for the alarm to be off.",
              "correct": "q \\to r",
              "distractors": [
                "r \\to q",
                "q \\leftrightarrow r",
                "\\sim q \\to r"
              ],
              "feedback": "\"It is sufficient that A for B\" means A → B. So q → r."
            },
            {
              "english": "For the door to unlock, it is necessary that the code is entered.",
              "correct": "p \\to s",
              "distractors": [
                "s \\to p",
                "p \\leftrightarrow s",
                "\\sim p \\to s"
              ],
              "feedback": "\"For B, it is necessary that A\" means B → A. So p → s."
            },
            {
              "english": "Not entering the code is sufficient for the door not to unlock.",
              "correct": "\\sim s \\to \\sim p",
              "distractors": [
                "\\sim p \\to \\sim s",
                "s \\to p",
                "\\sim s \\leftrightarrow \\sim p"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. ∼s → ∼p. Contrapositive of p → s."
            },
            {
              "english": "Using correct key or entering code is sufficient for the door to unlock.",
              "correct": "(q \\lor s) \\to p",
              "distractors": [
                "p \\to (q \\lor s)",
                "(q \\land s) \\to p",
                "p \\leftrightarrow (q \\lor s)"
              ],
              "feedback": "\"A or B is sufficient for C\" means (A ∨ B) → C."
            }
          ]
        },
        {
          "vars": {
            "p": "student understands",
            "q": "student practices",
            "r": "concept explained",
            "s": "examples given"
          },
          "items": [
            {
              "english": "Practising is necessary for understanding.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"A is necessary for B\" means B → A. So p → q. Understanding requires practice."
            },
            {
              "english": "Having the concept explained is sufficient for understanding.",
              "correct": "r \\to p",
              "distractors": [
                "p \\to r",
                "r \\leftrightarrow p",
                "\\sim r \\to p"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. So r → p."
            },
            {
              "english": "Examples being given is necessary and sufficient for understanding.",
              "correct": "s \\leftrightarrow p",
              "distractors": [
                "s \\to p",
                "p \\to s",
                "s \\land p"
              ],
              "feedback": "\"A is necessary and sufficient for B\" means A ↔ B."
            },
            {
              "english": "It is sufficient that examples are given for the concept to be explained.",
              "correct": "s \\to r",
              "distractors": [
                "r \\to s",
                "s \\leftrightarrow r",
                "s \\land r"
              ],
              "feedback": "\"It is sufficient that A for B\" means A → B. So s → r."
            },
            {
              "english": "For the student to practise, it is necessary that the concept is explained.",
              "correct": "q \\to r",
              "distractors": [
                "r \\to q",
                "q \\leftrightarrow r",
                "\\sim q \\to r"
              ],
              "feedback": "\"For B, it is necessary that A\" means B → A. So q → r."
            },
            {
              "english": "Not understanding is sufficient for concluding the student did not practise.",
              "correct": "\\sim p \\to \\sim q",
              "distractors": [
                "\\sim q \\to \\sim p",
                "p \\to q",
                "\\sim p \\leftrightarrow \\sim q"
              ],
              "feedback": "\"A is sufficient for B\" means A → B. ∼p → ∼q. The inverse of p → q."
            },
            {
              "english": "Practising and having the concept explained are both necessary for understanding.",
              "correct": "p \\to (q \\land r)",
              "distractors": [
                "(q \\land r) \\to p",
                "p \\leftrightarrow (q \\land r)",
                "p \\to (q \\lor r)"
              ],
              "feedback": "Two conditions both necessary for C means C → (A ∧ B). So p → (q ∧ r)."
            }
          ]
        }
      ]
    },
    {
      "name": "Iff & Negation",
      "sets": [
        {
          "vars": {
            "p": "statement p",
            "q": "statement q",
            "r": "statement r",
            "s": "statement s"
          },
          "items": [
            {
              "english": "p if and only if q.",
              "correct": "p \\leftrightarrow q",
              "distractors": [
                "p \\to q",
                "q \\to p",
                "p \\land q"
              ],
              "feedback": "\"A if and only if B\" is A ↔ B. Both A → B and B → A. Neither direction alone suffices."
            },
            {
              "english": "Neither p nor q.",
              "correct": "\\sim p \\land \\sim q",
              "distractors": [
                "\\sim(p \\land q)",
                "\\sim p \\lor \\sim q",
                "p \\lor q"
              ],
              "feedback": "\"Neither A nor B\" = ∼A ∧ ∼B. By De Morgan, = ∼(A ∨ B). The distractor ∼(p ∧ q) means \"not both\", allowing one."
            },
            {
              "english": "p unless q.",
              "correct": "\\sim q \\to p",
              "distractors": [
                "q \\to p",
                "p \\to \\sim q",
                "p \\leftrightarrow \\sim q"
              ],
              "feedback": "\"A unless B\" = ∼B → A. Equivalently: A ∨ B. The distractor q → p means \"if q then p\"."
            },
            {
              "english": "It is not true that if p then q.",
              "correct": "p \\land \\sim q",
              "distractors": [
                "\\sim p \\to q",
                "\\sim p \\land q",
                "p \\to \\sim q"
              ],
              "feedback": "The negation of p → q is p ∧ ∼q: ∼(p → q) ≡ p ∧ ∼q."
            },
            {
              "english": "p or q, but not both.",
              "correct": "(p \\lor q) \\land \\sim(p \\land q)",
              "distractors": [
                "p \\lor q",
                "p \\land q",
                "\\sim p \\land \\sim q"
              ],
              "feedback": "Exclusive OR: (p ∨ q) ∧ ∼(p ∧ q). The distractor p ∨ q alone is inclusive OR."
            },
            {
              "english": "Exactly one of p and q.",
              "correct": "(p \\land \\sim q) \\lor (\\sim p \\land q)",
              "distractors": [
                "p \\lor q",
                "p \\leftrightarrow q",
                "\\sim p \\land \\sim q"
              ],
              "feedback": "\"Exactly one\" = (p ∧ ∼q) ∨ (∼p ∧ q). The distractor p ↔ q means both true or both false."
            },
            {
              "english": "p and q, using only → and ∼.",
              "correct": "\\sim(p \\to \\sim q)",
              "distractors": [
                "p \\to q",
                "\\sim p \\to q",
                "\\sim(\\sim p \\to q)"
              ],
              "feedback": "p ∧ q ≡ ∼(p → ∼q). Negating \"p implies not q\" gives p and q both true."
            },
            {
              "english": "It is not true that p and q are equivalent.",
              "correct": "\\sim(p \\leftrightarrow q)",
              "distractors": [
                "\\sim p \\leftrightarrow \\sim q",
                "\\sim p \\land \\sim q",
                "p \\lor q"
              ],
              "feedback": "Negation of biconditional: ∼(p ↔ q). Note ∼p ↔ ∼q is equivalent to p ↔ q!"
            }
          ]
        },
        {
          "vars": {
            "p": "n is prime",
            "q": "n is odd",
            "r": "n multiple of 3",
            "s": "n is a square"
          },
          "items": [
            {
              "english": "n is a square iff n is neither odd nor a multiple of 3.",
              "correct": "s \\leftrightarrow (\\sim q \\land \\sim r)",
              "distractors": [
                "s \\to (\\sim q \\land \\sim r)",
                "(\\sim q \\land \\sim r) \\to s",
                "s \\leftrightarrow (q \\lor r)"
              ],
              "feedback": "\"A iff B\" is A ↔ B. Here B = ∼q ∧ ∼r. The distractor s ↔ (q ∨ r) is the opposite claim."
            },
            {
              "english": "n is a multiple of 3 only if n is a square, and n is a multiple of 3 if n is a square.",
              "correct": "r \\leftrightarrow s",
              "distractors": [
                "r \\to s",
                "s \\to r",
                "r \\land s"
              ],
              "feedback": "\"A only if B\" = A → B, \"A if B\" = B → A. Together: A ↔ B. So r ↔ s."
            },
            {
              "english": "n is neither prime nor odd.",
              "correct": "\\sim p \\land \\sim q",
              "distractors": [
                "\\sim(p \\land q)",
                "\\sim p \\lor \\sim q",
                "p \\land q"
              ],
              "feedback": "\"Neither A nor B\" = ∼A ∧ ∼B. The distractor ∼(p ∧ q) is \"not both\"."
            },
            {
              "english": "n is a multiple of 3 unless n is a square.",
              "correct": "\\sim s \\to r",
              "distractors": [
                "s \\to r",
                "r \\to \\sim s",
                "r \\leftrightarrow s"
              ],
              "feedback": "\"A unless B\" = ∼B → A. So ∼s → r."
            },
            {
              "english": "It is not true that if n is prime then n is odd.",
              "correct": "p \\land \\sim q",
              "distractors": [
                "\\sim p \\to q",
                "\\sim(p \\land q)",
                "p \\to \\sim q"
              ],
              "feedback": "Negation of p → q: p ∧ ∼q."
            },
            {
              "english": "Exactly one holds: n is prime or n is odd.",
              "correct": "(p \\land \\sim q) \\lor (\\sim p \\land q)",
              "distractors": [
                "p \\lor q",
                "p \\leftrightarrow q",
                "\\sim p \\land \\sim q"
              ],
              "feedback": "\"Exactly one\" = (p ∧ ∼q) ∨ (∼p ∧ q)."
            },
            {
              "english": "n is an odd prime, using only → and ∼.",
              "correct": "\\sim(p \\to \\sim q)",
              "distractors": [
                "p \\to q",
                "\\sim(p \\to q)",
                "\\sim q \\to p"
              ],
              "feedback": "p ∧ q ≡ ∼(p → ∼q). Odd prime = prime AND odd."
            }
          ]
        },
        {
          "vars": {
            "p": "a positive",
            "q": "a negative",
            "r": "a is zero",
            "s": "a rational"
          },
          "items": [
            {
              "english": "a is zero iff a is neither positive nor negative.",
              "correct": "r \\leftrightarrow (\\sim p \\land \\sim q)",
              "distractors": [
                "r \\to (\\sim p \\land \\sim q)",
                "(\\sim p \\land \\sim q) \\to r",
                "r \\leftrightarrow \\sim(p \\lor q)"
              ],
              "feedback": "\"A iff B\" is A ↔ B. Note ∼(p ∨ q) ≡ ∼p ∧ ∼q, so the last distractor is actually also correct by De Morgan. The one-direction distractors are wrong."
            },
            {
              "english": "a is neither zero nor negative.",
              "correct": "\\sim r \\land \\sim q",
              "distractors": [
                "\\sim(r \\land q)",
                "\\sim r \\lor \\sim q",
                "r \\lor q"
              ],
              "feedback": "\"Neither A nor B\" = ∼A ∧ ∼B. So ∼r ∧ ∼q."
            },
            {
              "english": "a is positive unless a is zero.",
              "correct": "\\sim r \\to p",
              "distractors": [
                "r \\to p",
                "p \\to \\sim r",
                "p \\lor \\sim r"
              ],
              "feedback": "\"A unless B\" = ∼B → A. So ∼r → p."
            },
            {
              "english": "It is not true that if a is positive then a is rational.",
              "correct": "p \\land \\sim s",
              "distractors": [
                "\\sim p \\to s",
                "p \\to \\sim s",
                "\\sim p \\land s"
              ],
              "feedback": "Negation of p → s: p ∧ ∼s."
            },
            {
              "english": "a is positive or negative, but not both.",
              "correct": "(p \\lor q) \\land \\sim(p \\land q)",
              "distractors": [
                "p \\lor q",
                "p \\land q",
                "\\sim p \\land \\sim q"
              ],
              "feedback": "Exclusive OR: (p ∨ q) ∧ ∼(p ∧ q)."
            },
            {
              "english": "Exactly one: a is positive or a is rational.",
              "correct": "(p \\land \\sim s) \\lor (\\sim p \\land s)",
              "distractors": [
                "p \\lor s",
                "p \\leftrightarrow s",
                "\\sim p \\land \\sim s"
              ],
              "feedback": "\"Exactly one\" = (p ∧ ∼s) ∨ (∼p ∧ s)."
            }
          ]
        },
        {
          "vars": {
            "p": "it is sunny",
            "q": "it is raining",
            "r": "it is cold",
            "s": "it is windy"
          },
          "items": [
            {
              "english": "It is sunny iff it is not raining.",
              "correct": "p \\leftrightarrow \\sim q",
              "distractors": [
                "p \\to \\sim q",
                "\\sim q \\to p",
                "p \\land \\sim q"
              ],
              "feedback": "\"A iff B\" is A ↔ B. Here B is ∼q. So p ↔ ∼q."
            },
            {
              "english": "It is neither raining nor cold.",
              "correct": "\\sim q \\land \\sim r",
              "distractors": [
                "\\sim(q \\land r)",
                "\\sim q \\lor \\sim r",
                "q \\lor r"
              ],
              "feedback": "\"Neither A nor B\" = ∼A ∧ ∼B."
            },
            {
              "english": "It is sunny unless it is raining.",
              "correct": "\\sim q \\to p",
              "distractors": [
                "q \\to p",
                "p \\to \\sim q",
                "p \\leftrightarrow \\sim q"
              ],
              "feedback": "\"A unless B\" = ∼B → A. So ∼q → p."
            },
            {
              "english": "It is not true that if it is cold then it is windy.",
              "correct": "r \\land \\sim s",
              "distractors": [
                "\\sim r \\to s",
                "r \\to \\sim s",
                "\\sim r \\land s"
              ],
              "feedback": "Negation of r → s: r ∧ ∼s."
            },
            {
              "english": "It is cold or windy, but not both.",
              "correct": "(r \\lor s) \\land \\sim(r \\land s)",
              "distractors": [
                "r \\lor s",
                "r \\land s",
                "\\sim r \\land \\sim s"
              ],
              "feedback": "Exclusive OR: (r ∨ s) ∧ ∼(r ∧ s)."
            },
            {
              "english": "Exactly one: it is sunny, or it is cold.",
              "correct": "(p \\land \\sim r) \\lor (\\sim p \\land r)",
              "distractors": [
                "p \\lor r",
                "p \\leftrightarrow r",
                "\\sim p \\land \\sim r"
              ],
              "feedback": "\"Exactly one\" = (p ∧ ∼r) ∨ (∼p ∧ r)."
            },
            {
              "english": "It is sunny and not raining, using only → and ∼.",
              "correct": "\\sim(p \\to q)",
              "distractors": [
                "p \\to \\sim q",
                "\\sim p \\to q",
                "\\sim(q \\to p)"
              ],
              "feedback": "p ∧ ∼q ≡ ∼(p → q). Since p → q ≡ ∼p ∨ q, negating gives p ∧ ∼q."
            }
          ]
        },
        {
          "vars": {
            "p": "student passes",
            "q": "student studies",
            "r": "attends class",
            "s": "does homework"
          },
          "items": [
            {
              "english": "The student passes iff the student studies.",
              "correct": "p \\leftrightarrow q",
              "distractors": [
                "p \\to q",
                "q \\to p",
                "p \\land q"
              ],
              "feedback": "\"A iff B\" is A ↔ B."
            },
            {
              "english": "The student neither studies nor does homework.",
              "correct": "\\sim q \\land \\sim s",
              "distractors": [
                "\\sim(q \\land s)",
                "\\sim q \\lor \\sim s",
                "q \\lor s"
              ],
              "feedback": "\"Neither A nor B\" = ∼A ∧ ∼B."
            },
            {
              "english": "The student passes unless the student does not study.",
              "correct": "q \\to p",
              "distractors": [
                "\\sim q \\to p",
                "p \\to q",
                "p \\leftrightarrow q"
              ],
              "feedback": "\"A unless B\" = ∼B → A. B = \"does not study\" = ∼q. So ∼(∼q) → p = q → p."
            },
            {
              "english": "It is not true that if the student attends class then the student passes.",
              "correct": "r \\land \\sim p",
              "distractors": [
                "\\sim r \\to p",
                "r \\to \\sim p",
                "\\sim r \\land p"
              ],
              "feedback": "Negation of r → p: r ∧ ∼p."
            },
            {
              "english": "The student studies or does homework, but not both.",
              "correct": "(q \\lor s) \\land \\sim(q \\land s)",
              "distractors": [
                "q \\lor s",
                "q \\land s",
                "\\sim q \\land \\sim s"
              ],
              "feedback": "Exclusive OR: (q ∨ s) ∧ ∼(q ∧ s)."
            },
            {
              "english": "Exactly one: attends class, or studies.",
              "correct": "(r \\land \\sim q) \\lor (\\sim r \\land q)",
              "distractors": [
                "r \\lor q",
                "r \\leftrightarrow q",
                "\\sim r \\land \\sim q"
              ],
              "feedback": "\"Exactly one\" = (r ∧ ∼q) ∨ (∼r ∧ q)."
            },
            {
              "english": "Attends class and does homework, using only → and ∼.",
              "correct": "\\sim(r \\to \\sim s)",
              "distractors": [
                "r \\to s",
                "\\sim(\\sim r \\to s)",
                "\\sim s \\to r"
              ],
              "feedback": "r ∧ s ≡ ∼(r → ∼s)."
            }
          ]
        },
        {
          "vars": {
            "p": "x>0",
            "q": "x=0",
            "r": "x≤1",
            "s": "x=1"
          },
          "items": [
            {
              "english": "x=0 iff x is not >0 and x is not =1.",
              "correct": "q \\leftrightarrow (\\sim p \\land \\sim s)",
              "distractors": [
                "q \\to (\\sim p \\land \\sim s)",
                "(\\sim p \\land \\sim s) \\to q",
                "q \\leftrightarrow (p \\land s)"
              ],
              "feedback": "\"A iff B\" is A ↔ B. So q ↔ (∼p ∧ ∼s)."
            },
            {
              "english": "x is neither >0 nor ≤1.",
              "correct": "\\sim p \\land \\sim r",
              "distractors": [
                "\\sim(p \\land r)",
                "\\sim p \\lor \\sim r",
                "p \\lor r"
              ],
              "feedback": "\"Neither A nor B\" = ∼A ∧ ∼B."
            },
            {
              "english": "x≤1 unless x=0.",
              "correct": "\\sim q \\to r",
              "distractors": [
                "q \\to r",
                "r \\to \\sim q",
                "r \\leftrightarrow q"
              ],
              "feedback": "\"A unless B\" = ∼B → A. So ∼q → r."
            },
            {
              "english": "It is not true that if x>0 then x=1.",
              "correct": "p \\land \\sim s",
              "distractors": [
                "\\sim p \\to s",
                "p \\to \\sim s",
                "\\sim p \\land s"
              ],
              "feedback": "Negation of p → s: p ∧ ∼s."
            },
            {
              "english": "x>0 or x=1, but not both.",
              "correct": "(p \\lor s) \\land \\sim(p \\land s)",
              "distractors": [
                "p \\lor s",
                "p \\land s",
                "\\sim p \\land \\sim s"
              ],
              "feedback": "Exclusive OR: (p ∨ s) ∧ ∼(p ∧ s)."
            },
            {
              "english": "Exactly one: x>0, x=0.",
              "correct": "(p \\land \\sim q) \\lor (\\sim p \\land q)",
              "distractors": [
                "p \\lor q",
                "p \\leftrightarrow q",
                "\\sim p \\land \\sim q"
              ],
              "feedback": "\"Exactly one\" = (p ∧ ∼q) ∨ (∼p ∧ q)."
            },
            {
              "english": "x>0 and x≤1, using only → and ∼.",
              "correct": "\\sim(p \\to \\sim r)",
              "distractors": [
                "p \\to r",
                "\\sim(\\sim p \\to r)",
                "\\sim r \\to p"
              ],
              "feedback": "p ∧ r ≡ ∼(p → ∼r)."
            },
            {
              "english": "0 < x ≤ 1.",
              "correct": "p \\land r",
              "distractors": [
                "p \\lor r",
                "p \\to r",
                "p \\leftrightarrow r"
              ],
              "feedback": "0 < x ≤ 1 = x>0 AND x≤1 = p ∧ r. The distractor p → r is weaker (allows x>1)."
            }
          ]
        },
        {
          "vars": {
            "p": "f differentiable",
            "q": "f continuous",
            "r": "f has derivative",
            "s": "f has limit"
          },
          "items": [
            {
              "english": "A function is differentiable iff it has a derivative.",
              "correct": "p \\leftrightarrow r",
              "distractors": [
                "p \\to r",
                "r \\to p",
                "p \\land r"
              ],
              "feedback": "\"A iff B\" is A ↔ B. True equivalence: differentiable = has derivative."
            },
            {
              "english": "A function is neither differentiable nor continuous.",
              "correct": "\\sim p \\land \\sim q",
              "distractors": [
                "\\sim(p \\land q)",
                "\\sim p \\lor \\sim q",
                "p \\lor q"
              ],
              "feedback": "\"Neither A nor B\" = ∼A ∧ ∼B."
            },
            {
              "english": "A function is continuous unless it is differentiable.",
              "correct": "\\sim p \\to q",
              "distractors": [
                "p \\to q",
                "q \\to \\sim p",
                "q \\leftrightarrow \\sim p"
              ],
              "feedback": "\"A unless B\" = ∼B → A. So ∼p → q."
            },
            {
              "english": "It is not true that if f is continuous then f has a limit.",
              "correct": "q \\land \\sim s",
              "distractors": [
                "\\sim q \\to s",
                "q \\to \\sim s",
                "\\sim q \\land s"
              ],
              "feedback": "Negation of q → s: q ∧ ∼s."
            },
            {
              "english": "f is continuous or has a limit, but not both.",
              "correct": "(q \\lor s) \\land \\sim(q \\land s)",
              "distractors": [
                "q \\lor s",
                "q \\land s",
                "\\sim q \\land \\sim s"
              ],
              "feedback": "Exclusive OR: (q ∨ s) ∧ ∼(q ∧ s)."
            },
            {
              "english": "Exactly one: f differentiable, or f has a limit.",
              "correct": "(p \\land \\sim s) \\lor (\\sim p \\land s)",
              "distractors": [
                "p \\lor s",
                "p \\leftrightarrow s",
                "\\sim p \\land \\sim s"
              ],
              "feedback": "\"Exactly one\" = (p ∧ ∼s) ∨ (∼p ∧ s)."
            }
          ]
        },
        {
          "vars": {
            "p": "DB consistent",
            "q": "DB available",
            "r": "backup exists",
            "s": "recovery possible"
          },
          "items": [
            {
              "english": "The DB is consistent iff recovery is possible.",
              "correct": "p \\leftrightarrow s",
              "distractors": [
                "p \\to s",
                "s \\to p",
                "p \\land s"
              ],
              "feedback": "\"A iff B\" is A ↔ B."
            },
            {
              "english": "The DB is neither consistent nor available.",
              "correct": "\\sim p \\land \\sim q",
              "distractors": [
                "\\sim(p \\land q)",
                "\\sim p \\lor \\sim q",
                "p \\lor q"
              ],
              "feedback": "\"Neither A nor B\" = ∼A ∧ ∼B."
            },
            {
              "english": "A backup exists unless recovery is possible.",
              "correct": "\\sim s \\to r",
              "distractors": [
                "s \\to r",
                "r \\to \\sim s",
                "r \\leftrightarrow s"
              ],
              "feedback": "\"A unless B\" = ∼B → A. So ∼s → r."
            },
            {
              "english": "It is not true that if a backup exists then the DB is available.",
              "correct": "r \\land \\sim q",
              "distractors": [
                "\\sim r \\to q",
                "r \\to \\sim q",
                "\\sim r \\land q"
              ],
              "feedback": "Negation of r → q: r ∧ ∼q."
            },
            {
              "english": "The DB is available or consistent, but not both.",
              "correct": "(q \\lor p) \\land \\sim(q \\land p)",
              "distractors": [
                "q \\lor p",
                "q \\land p",
                "\\sim q \\land \\sim p"
              ],
              "feedback": "Exclusive OR: (q ∨ p) ∧ ∼(q ∧ p)."
            },
            {
              "english": "Exactly one: a backup exists, or recovery is possible.",
              "correct": "(r \\land \\sim s) \\lor (\\sim r \\land s)",
              "distractors": [
                "r \\lor s",
                "r \\leftrightarrow s",
                "\\sim r \\land \\sim s"
              ],
              "feedback": "\"Exactly one\" = (r ∧ ∼s) ∨ (∼r ∧ s)."
            },
            {
              "english": "The DB is consistent and available, using only → and ∼.",
              "correct": "\\sim(p \\to \\sim q)",
              "distractors": [
                "p \\to q",
                "\\sim(\\sim p \\to q)",
                "\\sim q \\to p"
              ],
              "feedback": "p ∧ q ≡ ∼(p → ∼q)."
            }
          ]
        },
        {
          "vars": {
            "p": "light on",
            "q": "switch up",
            "r": "power connected",
            "s": "bulb works"
          },
          "items": [
            {
              "english": "The light is on iff the switch is up and power is connected.",
              "correct": "p \\leftrightarrow (q \\land r)",
              "distractors": [
                "p \\to (q \\land r)",
                "(q \\land r) \\to p",
                "p \\leftrightarrow (q \\lor r)"
              ],
              "feedback": "\"A iff B\" is A ↔ B. Here B = q ∧ r."
            },
            {
              "english": "The bulb is neither working nor the light is on.",
              "correct": "\\sim s \\land \\sim p",
              "distractors": [
                "\\sim(s \\land p)",
                "\\sim s \\lor \\sim p",
                "s \\lor p"
              ],
              "feedback": "\"Neither A nor B\" = ∼A ∧ ∼B."
            },
            {
              "english": "The light is on unless the switch is not up.",
              "correct": "q \\to p",
              "distractors": [
                "\\sim q \\to p",
                "p \\to q",
                "p \\leftrightarrow q"
              ],
              "feedback": "\"A unless B\" = ∼B → A. B = \"switch not up\" = ∼q. So ∼(∼q) → p = q → p."
            },
            {
              "english": "It is not true that if the switch is up then the light is on.",
              "correct": "q \\land \\sim p",
              "distractors": [
                "\\sim q \\to p",
                "q \\to \\sim p",
                "\\sim q \\land p"
              ],
              "feedback": "Negation of q → p: q ∧ ∼p."
            },
            {
              "english": "The switch is up or power is connected, but not both.",
              "correct": "(q \\lor r) \\land \\sim(q \\land r)",
              "distractors": [
                "q \\lor r",
                "q \\land r",
                "\\sim q \\land \\sim r"
              ],
              "feedback": "Exclusive OR: (q ∨ r) ∧ ∼(q ∧ r)."
            },
            {
              "english": "Exactly one: the bulb works, or the switch is up.",
              "correct": "(s \\land \\sim q) \\lor (\\sim s \\land q)",
              "distractors": [
                "s \\lor q",
                "s \\leftrightarrow q",
                "\\sim s \\land \\sim q"
              ],
              "feedback": "\"Exactly one\" = (s ∧ ∼q) ∨ (∼s ∧ q)."
            },
            {
              "english": "The switch is up and power connected, using only → and ∼.",
              "correct": "\\sim(q \\to \\sim r)",
              "distractors": [
                "q \\to r",
                "\\sim(\\sim q \\to r)",
                "\\sim r \\to q"
              ],
              "feedback": "q ∧ r ≡ ∼(q → ∼r)."
            }
          ]
        },
        {
          "vars": {
            "p": "algorithm terminates",
            "q": "input valid",
            "r": "loop bounded",
            "s": "recursion has base case"
          },
          "items": [
            {
              "english": "The algorithm terminates iff the loop is bounded.",
              "correct": "p \\leftrightarrow r",
              "distractors": [
                "p \\to r",
                "r \\to p",
                "p \\land r"
              ],
              "feedback": "\"A iff B\" is A ↔ B."
            },
            {
              "english": "The algorithm neither terminates nor has valid input.",
              "correct": "\\sim p \\land \\sim q",
              "distractors": [
                "\\sim(p \\land q)",
                "\\sim p \\lor \\sim q",
                "p \\lor q"
              ],
              "feedback": "\"Neither A nor B\" = ∼A ∧ ∼B."
            },
            {
              "english": "The algorithm terminates unless the recursion does not have a base case.",
              "correct": "s \\to p",
              "distractors": [
                "\\sim s \\to p",
                "p \\to s",
                "p \\leftrightarrow s"
              ],
              "feedback": "\"A unless B\" = ∼B → A. B = \"no base case\" = ∼s. So ∼(∼s) → p = s → p."
            },
            {
              "english": "It is not true that if the loop is bounded then the algorithm terminates.",
              "correct": "r \\land \\sim p",
              "distractors": [
                "\\sim r \\to p",
                "r \\to \\sim p",
                "\\sim r \\land p"
              ],
              "feedback": "Negation of r → p: r ∧ ∼p."
            },
            {
              "english": "The input is valid or the loop is bounded, but not both.",
              "correct": "(q \\lor r) \\land \\sim(q \\land r)",
              "distractors": [
                "q \\lor r",
                "q \\land r",
                "\\sim q \\land \\sim r"
              ],
              "feedback": "Exclusive OR: (q ∨ r) ∧ ∼(q ∧ r)."
            },
            {
              "english": "Exactly one: recursion has base case, or algorithm terminates.",
              "correct": "(s \\land \\sim p) \\lor (\\sim s \\land p)",
              "distractors": [
                "s \\lor p",
                "s \\leftrightarrow p",
                "\\sim s \\land \\sim p"
              ],
              "feedback": "\"Exactly one\" = (s ∧ ∼p) ∨ (∼s ∧ p)."
            },
            {
              "english": "The input is valid and the loop bounded, using only → and ∼.",
              "correct": "\\sim(q \\to \\sim r)",
              "distractors": [
                "q \\to r",
                "\\sim(\\sim q \\to r)",
                "\\sim r \\to q"
              ],
              "feedback": "q ∧ r ≡ ∼(q → ∼r)."
            },
            {
              "english": "p or q or both, using only → and ∼.",
              "correct": "\\sim p \\to q",
              "distractors": [
                "p \\to q",
                "\\sim(p \\to q)",
                "p \\land q"
              ],
              "feedback": "p ∨ q ≡ ∼p → q. By implication law: ∼p → q ≡ p ∨ q."
            }
          ]
        }
      ]
    },
    {
      "name": "Compound Conditions",
      "sets": [
        {
          "vars": {
            "p": "n even",
            "q": "n divisible by 3",
            "r": "n divisible by 4",
            "s": "n negative"
          },
          "items": [
            {
              "english": "n is even and divisible by 3.",
              "correct": "p \\land q",
              "distractors": [
                "p \\lor q",
                "p \\to q",
                "p \\leftrightarrow q"
              ],
              "feedback": "\"A and B\" = A ∧ B. The distractor p → q asserts a conditional relationship."
            },
            {
              "english": "n is even or divisible by 3.",
              "correct": "p \\lor q",
              "distractors": [
                "p \\land q",
                "p \\to q",
                "p \\leftrightarrow q"
              ],
              "feedback": "\"A or B\" = A ∨ B (inclusive OR)."
            },
            {
              "english": "n is divisible by 3 but not even.",
              "correct": "q \\land \\sim p",
              "distractors": [
                "q \\to \\sim p",
                "\\sim p \\to q",
                "q \\lor \\sim p"
              ],
              "feedback": "\"A but not B\" = A ∧ ∼B. \"But\" in English is just \"and\" with contrast."
            },
            {
              "english": "n is divisible by 6.",
              "correct": "p \\land q",
              "distractors": [
                "p \\lor q",
                "p \\to q",
                "\\sim p \\land q"
              ],
              "feedback": "n divisible by 6 = divisible by 2 AND 3. So p ∧ q."
            },
            {
              "english": "All of: n is even, divisible by 3, and negative.",
              "correct": "p \\land q \\land s",
              "distractors": [
                "p \\lor q \\lor s",
                "(p \\land q) \\to s",
                "p \\leftrightarrow (q \\land s)"
              ],
              "feedback": "\"All of A, B, C\" = A ∧ B ∧ C."
            },
            {
              "english": "At least one of: n divisible by 4, n negative.",
              "correct": "r \\lor s",
              "distractors": [
                "r \\land s",
                "r \\to s",
                "r \\leftrightarrow s"
              ],
              "feedback": "\"At least one of A, B\" = A ∨ B."
            },
            {
              "english": "n is divisible by 4 but not even.",
              "correct": "r \\land \\sim p",
              "distractors": [
                "r \\to \\sim p",
                "\\sim p \\to r",
                "r \\lor \\sim p"
              ],
              "feedback": "\"A but not B\" = A ∧ ∼B. (Impossible in reality but correct translation.)"
            },
            {
              "english": "Not all of: n even, divisible by 3, negative.",
              "correct": "\\sim(p \\land q \\land s)",
              "distractors": [
                "\\sim p \\land \\sim q \\land \\sim s",
                "\\sim p \\lor q \\lor s",
                "p \\land q \\land s"
              ],
              "feedback": "\"Not all of A,B,C\" = ∼(A ∧ B ∧ C). By De Morgan = ∼A ∨ ∼B ∨ ∼C. The distractor with all negated means NONE holds."
            }
          ]
        },
        {
          "vars": {
            "p": "a>0",
            "q": "a<0",
            "r": "a=0",
            "s": "a>1"
          },
          "items": [
            {
              "english": "a is positive and not greater than 1.",
              "correct": "p \\land \\sim s",
              "distractors": [
                "p \\to \\sim s",
                "\\sim s \\to p",
                "p \\lor \\sim s"
              ],
              "feedback": "\"A and not B\" = A ∧ ∼B. So p ∧ ∼s."
            },
            {
              "english": "0 < a ≤ 1.",
              "correct": "p \\land \\sim s",
              "distractors": [
                "p \\lor \\sim s",
                "p \\to \\sim s",
                "p \\leftrightarrow \\sim s"
              ],
              "feedback": "0 < a ≤ 1 = a>0 AND a≤1. With s = \"a>1\", ∼s = a≤1. So p ∧ ∼s."
            },
            {
              "english": "a is non-negative.",
              "correct": "p \\lor r",
              "distractors": [
                "p \\land r",
                "p \\to r",
                "\\sim q"
              ],
              "feedback": "Non-negative = a>0 OR a=0 = p ∨ r. The distractor ∼q is equivalent but less direct with given variables."
            },
            {
              "english": "a is positive or zero, but not greater than 1.",
              "correct": "(p \\lor r) \\land \\sim s",
              "distractors": [
                "(p \\lor r) \\to \\sim s",
                "p \\lor r \\lor \\sim s",
                "(p \\land r) \\land \\sim s"
              ],
              "feedback": "(p ∨ r) ∧ ∼s."
            },
            {
              "english": "At least one of: a>0, a=0, a>1.",
              "correct": "p \\lor r \\lor s",
              "distractors": [
                "p \\land r \\land s",
                "p \\to r \\to s",
                "p \\leftrightarrow r \\leftrightarrow s"
              ],
              "feedback": "\"At least one of A,B,C\" = A ∨ B ∨ C."
            },
            {
              "english": "None of: a>0, a<0, a=0.",
              "correct": "\\sim p \\land \\sim q \\land \\sim r",
              "distractors": [
                "\\sim(p \\land q \\land r)",
                "\\sim p \\lor \\sim q \\lor \\sim r",
                "p \\lor q \\lor r"
              ],
              "feedback": "\"None of A,B,C\" = all three false = ∼A ∧ ∼B ∧ ∼C. The distractor ∼(p∧q∧r) says \"not all true\", weaker."
            },
            {
              "english": "Each of a>0 and a>1 must hold.",
              "correct": "p \\land s",
              "distractors": [
                "p \\lor s",
                "p \\to s",
                "s \\to p"
              ],
              "feedback": "\"Each of A and B\" = A ∧ B. If s (a>1) then p (a>0) automatically, but the conjunction is still correct."
            }
          ]
        },
        {
          "vars": {
            "p": "pass exam",
            "q": "pass course",
            "r": "attend lectures",
            "s": "submit assignments"
          },
          "items": [
            {
              "english": "The student passes the exam and the course.",
              "correct": "p \\land q",
              "distractors": [
                "p \\lor q",
                "p \\to q",
                "p \\leftrightarrow q"
              ],
              "feedback": "\"A and B\" = A ∧ B."
            },
            {
              "english": "The student passes the exam or the course, or both.",
              "correct": "p \\lor q",
              "distractors": [
                "p \\land q",
                "(p \\lor q) \\land \\sim(p \\land q)",
                "p \\to q"
              ],
              "feedback": "\"A or B, or both\" emphatically = inclusive OR: p ∨ q."
            },
            {
              "english": "The student attends lectures but does not pass the exam.",
              "correct": "r \\land \\sim p",
              "distractors": [
                "r \\to \\sim p",
                "\\sim p \\to r",
                "r \\lor \\sim p"
              ],
              "feedback": "\"A but not B\" = A ∧ ∼B."
            },
            {
              "english": "The student passes the course only if they pass the exam and attend lectures.",
              "correct": "q \\to (p \\land r)",
              "distractors": [
                "(p \\land r) \\to q",
                "q \\leftrightarrow (p \\land r)",
                "q \\land p \\land r"
              ],
              "feedback": "\"A only if B\" = A → B. B = p ∧ r. So q → (p ∧ r)."
            },
            {
              "english": "All of: attends lectures, submits assignments, passes the exam.",
              "correct": "r \\land s \\land p",
              "distractors": [
                "r \\lor s \\lor p",
                "r \\to s \\to p",
                "(r \\land s) \\to p"
              ],
              "feedback": "\"All of A,B,C\" = A ∧ B ∧ C."
            },
            {
              "english": "At least one of: attending lectures, submitting assignments.",
              "correct": "r \\lor s",
              "distractors": [
                "r \\land s",
                "r \\to s",
                "r \\leftrightarrow s"
              ],
              "feedback": "\"At least one of A,B\" = A ∨ B."
            },
            {
              "english": "Not: the student attends lectures, submits assignments, and passes the exam.",
              "correct": "\\sim(r \\land s \\land p)",
              "distractors": [
                "\\sim r \\land \\sim s \\land \\sim p",
                "\\sim r \\lor s \\lor p",
                "r \\land s \\land p"
              ],
              "feedback": "\"Not (A and B and C)\" = ∼(A ∧ B ∧ C). The first distractor says NONE hold."
            },
            {
              "english": "The student passes the exam and course, but does not submit assignments.",
              "correct": "(p \\land q) \\land \\sim s",
              "distractors": [
                "(p \\land q) \\to \\sim s",
                "p \\land q \\land s",
                "(p \\lor q) \\land \\sim s"
              ],
              "feedback": "\"A and B but not C\" = (A ∧ B) ∧ ∼C."
            }
          ]
        },
        {
          "vars": {
            "p": "it is Monday",
            "q": "it is Tuesday",
            "r": "it is a weekday",
            "s": "store is open"
          },
          "items": [
            {
              "english": "It is Monday or Tuesday.",
              "correct": "p \\lor q",
              "distractors": [
                "p \\land q",
                "p \\to q",
                "p \\leftrightarrow q"
              ],
              "feedback": "\"A or B\" = A ∨ B."
            },
            {
              "english": "It is Monday but not a weekday.",
              "correct": "p \\land \\sim r",
              "distractors": [
                "p \\to \\sim r",
                "\\sim r \\to p",
                "p \\lor \\sim r"
              ],
              "feedback": "\"A but not B\" = A ∧ ∼B. Contradictory claim, but correct translation."
            },
            {
              "english": "The store is open only if it is a weekday and not Tuesday.",
              "correct": "s \\to (r \\land \\sim q)",
              "distractors": [
                "(r \\land \\sim q) \\to s",
                "s \\leftrightarrow (r \\land \\sim q)",
                "s \\land r \\land \\sim q"
              ],
              "feedback": "\"A only if B\" = A → B. B = r ∧ ∼q. So s → (r ∧ ∼q)."
            },
            {
              "english": "If Monday then store open, and if Tuesday then store open.",
              "correct": "(p \\to s) \\land (q \\to s)",
              "distractors": [
                "(p \\land q) \\to s",
                "p \\to (q \\to s)",
                "s \\to (p \\land q)"
              ],
              "feedback": "\"If A then B, and if C then B\" = (A → B) ∧ (C → B)."
            },
            {
              "english": "All of Monday, Tuesday, and weekday hold.",
              "correct": "p \\land q \\land r",
              "distractors": [
                "p \\lor q \\lor r",
                "p \\to q \\to r",
                "p \\leftrightarrow q \\leftrightarrow r"
              ],
              "feedback": "\"All of A,B,C\" = A ∧ B ∧ C."
            },
            {
              "english": "At least one: Monday, Tuesday, or store is open.",
              "correct": "p \\lor q \\lor s",
              "distractors": [
                "p \\land q \\land s",
                "p \\to q \\to s",
                "p \\leftrightarrow q \\leftrightarrow s"
              ],
              "feedback": "\"At least one of A,B,C\" = A ∨ B ∨ C."
            },
            {
              "english": "Not all false: it is Monday, it is Tuesday.",
              "correct": "\\sim(\\sim p \\land \\sim q)",
              "distractors": [
                "p \\land q",
                "\\sim p \\land \\sim q",
                "\\sim p \\lor \\sim q"
              ],
              "feedback": "\"Not all false\" = ∼(∼A ∧ ∼B) = A ∨ B. So ∼(∼p ∧ ∼q)."
            },
            {
              "english": "The store is open iff it is a weekday, but not true that if Tuesday then store open.",
              "correct": "(s \\leftrightarrow r) \\land \\sim(q \\to s)",
              "distractors": [
                "s \\leftrightarrow r",
                "(s \\leftrightarrow r) \\land (q \\to s)",
                "s \\leftrightarrow (r \\land \\sim q)"
              ],
              "feedback": "Biconditional + negated conditional: (s ↔ r) ∧ ∼(q → s)."
            }
          ]
        },
        {
          "vars": {
            "p": "x>0",
            "q": "x<5",
            "r": "x=3",
            "s": "x integer"
          },
          "items": [
            {
              "english": "x is positive and less than 5.",
              "correct": "p \\land q",
              "distractors": [
                "p \\lor q",
                "p \\to q",
                "p \\leftrightarrow q"
              ],
              "feedback": "\"A and B\" = A ∧ B. This is 0 < x < 5."
            },
            {
              "english": "x is positive or an integer.",
              "correct": "p \\lor s",
              "distractors": [
                "p \\land s",
                "p \\to s",
                "p \\leftrightarrow s"
              ],
              "feedback": "\"A or B\" = A ∨ B."
            },
            {
              "english": "x equals 3 but is not an integer.",
              "correct": "r \\land \\sim s",
              "distractors": [
                "r \\to \\sim s",
                "\\sim s \\to r",
                "r \\lor \\sim s"
              ],
              "feedback": "\"A but not B\" = A ∧ ∼B. 3 IS an integer, so false claim."
            },
            {
              "english": "If x is positive and less than 5, then x equals 3.",
              "correct": "(p \\land q) \\to r",
              "distractors": [
                "p \\to (q \\to r)",
                "(p \\lor q) \\to r",
                "p \\land (q \\to r)"
              ],
              "feedback": "\"If (A and B) then C\" = (A ∧ B) → C. Note: p → (q → r) is equivalent by exportation, but (p ∧ q) → r is the standard form."
            },
            {
              "english": "x is an integer only if x is positive or x is less than 5.",
              "correct": "s \\to (p \\lor q)",
              "distractors": [
                "(p \\lor q) \\to s",
                "s \\leftrightarrow (p \\lor q)",
                "s \\land (p \\lor q)"
              ],
              "feedback": "\"A only if B\" = A → B. B = p ∨ q. So s → (p ∨ q)."
            },
            {
              "english": "All of x>0, x<5, and x is an integer.",
              "correct": "p \\land q \\land s",
              "distractors": [
                "p \\lor q \\lor s",
                "p \\to q \\to s",
                "(p \\land q) \\to s"
              ],
              "feedback": "\"All of A,B,C\" = A ∧ B ∧ C."
            },
            {
              "english": "At least one: x>0, x=3, x integer.",
              "correct": "p \\lor r \\lor s",
              "distractors": [
                "p \\land r \\land s",
                "p \\to r \\to s",
                "p \\leftrightarrow r \\leftrightarrow s"
              ],
              "feedback": "\"At least one of A,B,C\" = A ∨ B ∨ C."
            },
            {
              "english": "Not all three: x>0, x<5, x integer.",
              "correct": "\\sim(p \\land q \\land s)",
              "distractors": [
                "\\sim p \\land \\sim q \\land \\sim s",
                "p \\land q \\land s",
                "\\sim p \\lor q \\lor s"
              ],
              "feedback": "\"Not (A ∧ B ∧ C)\" = ∼(A ∧ B ∧ C). By De Morgan = ∼A ∨ ∼B ∨ ∼C."
            }
          ]
        },
        {
          "vars": {
            "p": "team trains",
            "q": "team has strategy",
            "r": "team wins",
            "s": "team qualifies"
          },
          "items": [
            {
              "english": "The team trains and has a strategy.",
              "correct": "p \\land q",
              "distractors": [
                "p \\lor q",
                "p \\to q",
                "p \\leftrightarrow q"
              ],
              "feedback": "\"A and B\" = A ∧ B."
            },
            {
              "english": "The team trains or has a strategy.",
              "correct": "p \\lor q",
              "distractors": [
                "p \\land q",
                "p \\to q",
                "p \\leftrightarrow q"
              ],
              "feedback": "\"A or B\" = A ∨ B."
            },
            {
              "english": "The team trains but does not win.",
              "correct": "p \\land \\sim r",
              "distractors": [
                "p \\to \\sim r",
                "\\sim r \\to p",
                "p \\lor \\sim r"
              ],
              "feedback": "\"A but not B\" = A ∧ ∼B."
            },
            {
              "english": "Training and having a strategy are necessary for winning.",
              "correct": "r \\to (p \\land q)",
              "distractors": [
                "(p \\land q) \\to r",
                "r \\leftrightarrow (p \\land q)",
                "r \\land p \\land q"
              ],
              "feedback": "\"A and B are necessary for C\" = C → (A ∧ B). So r → (p ∧ q). The distractor (p∧q) → r would mean sufficient."
            },
            {
              "english": "Training or having a strategy is sufficient for qualifying.",
              "correct": "(p \\lor q) \\to s",
              "distractors": [
                "s \\to (p \\lor q)",
                "(p \\land q) \\to s",
                "s \\leftrightarrow (p \\lor q)"
              ],
              "feedback": "\"A or B is sufficient for C\" = (A ∨ B) → C."
            },
            {
              "english": "The team trains and has a strategy, and either wins or qualifies.",
              "correct": "(p \\land q) \\land (r \\lor s)",
              "distractors": [
                "(p \\land q) \\to (r \\lor s)",
                "(p \\lor q) \\land (r \\land s)",
                "p \\land q \\land r \\land s"
              ],
              "feedback": "(p ∧ q) ∧ (r ∨ s). The distractor p∧q∧r∧s is stronger."
            },
            {
              "english": "If trains, then if has strategy, wins.",
              "correct": "p \\to (q \\to r)",
              "distractors": [
                "p \\to (q \\land r)",
                "(p \\land q) \\to r",
                "q \\to (p \\to r)"
              ],
              "feedback": "\"If A then (if B then C)\" = A → (B → C). The distractor p → (q ∧ r) is much stronger."
            },
            {
              "english": "Neither training nor strategy alone is sufficient for winning, but together they are.",
              "correct": "\\sim(p \\to r) \\land \\sim(q \\to r) \\land ((p \\land q) \\to r)",
              "distractors": [
                "(p \\to r) \\land (q \\to r)",
                "(p \\lor q) \\to r",
                "\\sim(p \\land q) \\to r"
              ],
              "feedback": "Each alone NOT sufficient: ∼(p→r) ≡ p∧∼r and ∼(q→r) ≡ q∧∼r. Together sufficient: (p∧q) → r."
            }
          ]
        },
        {
          "vars": {
            "p": "a even",
            "q": "a positive",
            "r": "a divisible by 3",
            "s": "a divisible by 5"
          },
          "items": [
            {
              "english": "a is even and positive.",
              "correct": "p \\land q",
              "distractors": [
                "p \\lor q",
                "p \\to q",
                "p \\leftrightarrow q"
              ],
              "feedback": "\"A and B\" = A ∧ B."
            },
            {
              "english": "a is even or positive.",
              "correct": "p \\lor q",
              "distractors": [
                "p \\land q",
                "p \\to q",
                "p \\leftrightarrow q"
              ],
              "feedback": "\"A or B\" = A ∨ B."
            },
            {
              "english": "a is divisible by 3 but not by 5.",
              "correct": "r \\land \\sim s",
              "distractors": [
                "r \\to \\sim s",
                "\\sim s \\to r",
                "r \\lor \\sim s"
              ],
              "feedback": "\"A but not B\" = A ∧ ∼B."
            },
            {
              "english": "a is divisible by 30.",
              "correct": "p \\land r \\land s",
              "distractors": [
                "p \\lor r \\lor s",
                "p \\to r \\to s",
                "(p \\land r) \\lor s"
              ],
              "feedback": "a divisible by 30 = divisible by 2, 3, and 5. So p ∧ r ∧ s."
            },
            {
              "english": "a is divisible by 6 only if a is even.",
              "correct": "(p \\land r) \\to p",
              "distractors": [
                "p \\to (p \\land r)",
                "(p \\land r) \\land p",
                "p \\leftrightarrow (p \\land r)"
              ],
              "feedback": "\"Divisible by 6\" = p ∧ r. \"Only if a is even\" = (p∧r) → p. This is a tautology."
            },
            {
              "english": "Being positive and divisible by 3 is sufficient for being divisible by 15.",
              "correct": "(q \\land r) \\to s",
              "distractors": [
                "s \\to (q \\land r)",
                "(q \\land r) \\leftrightarrow s",
                "(q \\lor r) \\to s"
              ],
              "feedback": "\"A is sufficient for B\" = A → B. A = q ∧ r, B = s. So (q ∧ r) → s."
            },
            {
              "english": "At least two of: a even, positive, divisible by 3.",
              "correct": "(p \\land q) \\lor (p \\land r) \\lor (q \\land r)",
              "distractors": [
                "p \\land q \\land r",
                "p \\lor q \\lor r",
                "(p \\land q) \\land r"
              ],
              "feedback": "\"At least two of three\" = (p∧q) ∨ (p∧r) ∨ (q∧r). The distractor p∧q∧r requires all three."
            }
          ]
        },
        {
          "vars": {
            "p": "f increasing",
            "q": "f decreasing",
            "r": "f constant",
            "s": "f monotonic"
          },
          "items": [
            {
              "english": "f is increasing or decreasing.",
              "correct": "p \\lor q",
              "distractors": [
                "p \\land q",
                "p \\to q",
                "p \\leftrightarrow q"
              ],
              "feedback": "\"A or B\" = A ∨ B."
            },
            {
              "english": "f is increasing but not monotonic.",
              "correct": "p \\land \\sim s",
              "distractors": [
                "p \\to \\sim s",
                "\\sim s \\to p",
                "p \\lor \\sim s"
              ],
              "feedback": "\"A but not B\" = A ∧ ∼B. Contradictory since increasing ⇒ monotonic."
            },
            {
              "english": "f is monotonic only if f is increasing or decreasing.",
              "correct": "s \\to (p \\lor q)",
              "distractors": [
                "(p \\lor q) \\to s",
                "s \\leftrightarrow (p \\lor q)",
                "s \\land (p \\lor q)"
              ],
              "feedback": "\"A only if B\" = A → B. So s → (p ∨ q)."
            },
            {
              "english": "f increasing is sufficient for monotonic, and f constant is also sufficient.",
              "correct": "(p \\to s) \\land (r \\to s)",
              "distractors": [
                "(p \\land r) \\to s",
                "(p \\lor r) \\to s",
                "s \\to (p \\land r)"
              ],
              "feedback": "Two separate sufficient conditions: (A → C) ∧ (B → C)."
            },
            {
              "english": "Neither increasing nor decreasing is necessary for being monotonic.",
              "correct": "\\sim(s \\to p) \\land \\sim(s \\to q)",
              "distractors": [
                "s \\to \\sim(p \\lor q)",
                "\\sim(p \\lor q) \\to s",
                "\\sim s \\to \\sim p \\land \\sim q"
              ],
              "feedback": "\"A is not necessary for B\" = ∼(B → A). So ∼(s→p) ∧ ∼(s→q) = (s∧∼p) ∧ (s∧∼q)."
            },
            {
              "english": "f is not both increasing and decreasing.",
              "correct": "\\sim(p \\land q)",
              "distractors": [
                "\\sim p \\land \\sim q",
                "p \\land q",
                "\\sim p \\lor q"
              ],
              "feedback": "\"Not both A and B\" = ∼(A ∧ B) = ∼A ∨ ∼B. The distractor ∼p∧∼q says neither holds."
            },
            {
              "english": "Exactly two of: increasing, decreasing, constant.",
              "correct": "(p \\land q \\land \\sim r) \\lor (p \\land \\sim q \\land r) \\lor (\\sim p \\land q \\land r)",
              "distractors": [
                "p \\land q \\land r",
                "p \\lor q \\lor r",
                "(p \\land q) \\lor r"
              ],
              "feedback": "\"Exactly two of three\": enumerate cases."
            }
          ]
        },
        {
          "vars": {
            "p": "password long",
            "q": "has numbers",
            "r": "has symbols",
            "s": "password secure"
          },
          "items": [
            {
              "english": "The password is long and has numbers.",
              "correct": "p \\land q",
              "distractors": [
                "p \\lor q",
                "p \\to q",
                "p \\leftrightarrow q"
              ],
              "feedback": "\"A and B\" = A ∧ B."
            },
            {
              "english": "The password is long or has symbols.",
              "correct": "p \\lor r",
              "distractors": [
                "p \\land r",
                "p \\to r",
                "p \\leftrightarrow r"
              ],
              "feedback": "\"A or B\" = A ∨ B."
            },
            {
              "english": "The password has numbers but is not long.",
              "correct": "q \\land \\sim p",
              "distractors": [
                "q \\to \\sim p",
                "\\sim p \\to q",
                "q \\lor \\sim p"
              ],
              "feedback": "\"A but not B\" = A ∧ ∼B."
            },
            {
              "english": "Being long and having numbers is necessary for being secure.",
              "correct": "s \\to (p \\land q)",
              "distractors": [
                "(p \\land q) \\to s",
                "s \\leftrightarrow (p \\land q)",
                "s \\land p \\land q"
              ],
              "feedback": "\"A is necessary for B\" = B → A. So s → (p ∧ q)."
            },
            {
              "english": "Having numbers or symbols is sufficient for being secure.",
              "correct": "(q \\lor r) \\to s",
              "distractors": [
                "s \\to (q \\lor r)",
                "(q \\land r) \\to s",
                "s \\leftrightarrow (q \\lor r)"
              ],
              "feedback": "\"A is sufficient for B\" = A → B. So (q ∨ r) → s."
            },
            {
              "english": "The password is secure only if long and (has numbers or symbols).",
              "correct": "s \\to (p \\land (q \\lor r))",
              "distractors": [
                "(p \\land (q \\lor r)) \\to s",
                "s \\leftrightarrow (p \\land (q \\lor r))",
                "s \\to (p \\lor q \\lor r)"
              ],
              "feedback": "\"A only if B\" = A → B. B = p ∧ (q ∨ r)."
            },
            {
              "english": "Not all three conditions (long, numbers, symbols) are required for security.",
              "correct": "\\sim(s \\to (p \\land q \\land r))",
              "distractors": [
                "s \\to \\sim(p \\land q \\land r)",
                "\\sim s \\to (p \\land q \\land r)",
                "\\sim(p \\land q \\land r) \\to s"
              ],
              "feedback": "\"A is not required for B\" = ∼(B → A). So ∼(s → (p∧q∧r)) = s ∧ ∼(p∧q∧r)."
            }
          ]
        },
        {
          "vars": {
            "p": "2|n",
            "q": "3|n",
            "r": "5|n",
            "s": "n multiple of 30"
          },
          "items": [
            {
              "english": "2 divides n and 3 divides n.",
              "correct": "p \\land q",
              "distractors": [
                "p \\lor q",
                "p \\to q",
                "p \\leftrightarrow q"
              ],
              "feedback": "\"A and B\" = A ∧ B."
            },
            {
              "english": "2 divides n or 5 divides n.",
              "correct": "p \\lor r",
              "distractors": [
                "p \\land r",
                "p \\to r",
                "p \\leftrightarrow r"
              ],
              "feedback": "\"A or B\" = A ∨ B."
            },
            {
              "english": "3 divides n but 5 does not divide n.",
              "correct": "q \\land \\sim r",
              "distractors": [
                "q \\to \\sim r",
                "\\sim r \\to q",
                "q \\lor \\sim r"
              ],
              "feedback": "\"A but not B\" = A ∧ ∼B."
            },
            {
              "english": "2, 3, and 5 each divide n.",
              "correct": "p \\land q \\land r",
              "distractors": [
                "p \\lor q \\lor r",
                "p \\to q \\to r",
                "(p \\land q) \\to r"
              ],
              "feedback": "\"A, B, C each hold\" = A ∧ B ∧ C."
            },
            {
              "english": "n is a multiple of 6.",
              "correct": "p \\land q",
              "distractors": [
                "p \\lor q",
                "p \\to q",
                "p \\leftrightarrow q"
              ],
              "feedback": "Multiple of 6 = divisible by 2 AND 3. So p ∧ q."
            },
            {
              "english": "n is a multiple of 30 iff 2, 3, and 5 each divide n.",
              "correct": "s \\leftrightarrow (p \\land q \\land r)",
              "distractors": [
                "s \\to (p \\land q \\land r)",
                "(p \\land q \\land r) \\to s",
                "s \\land p \\land q \\land r"
              ],
              "feedback": "\"A iff B\" is A ↔ B. True equivalence (2,3,5 are coprime)."
            },
            {
              "english": "It is not necessary that all three of 2,3,5 divide n for n to be even.",
              "correct": "\\sim(p \\to (p \\land q \\land r))",
              "distractors": [
                "p \\to (p \\land q \\land r)",
                "(p \\land q \\land r) \\to p",
                "\\sim p \\to (p \\land q \\land r)"
              ],
              "feedback": "\"A is not necessary for B\" = ∼(B → A). So ∼(p → (p∧q∧r))."
            },
            {
              "english": "At least one of 2,3,5 does NOT divide n.",
              "correct": "\\sim p \\lor \\sim q \\lor \\sim r",
              "distractors": [
                "\\sim(p \\land q \\land r)",
                "\\sim p \\land \\sim q \\land \\sim r",
                "p \\lor q \\lor r"
              ],
              "feedback": "\"At least one does NOT hold\" = ∼A ∨ ∼B ∨ ∼C. Equivalent to ∼(A∧B∧C) by De Morgan."
            }
          ]
        }
      ]
    },
    {
      "name": "Mixed Challenge",
      "sets": [
        {
          "vars": {
            "p": "it rains",
            "q": "ground wet",
            "r": "it is cloudy",
            "s": "temperature low"
          },
          "items": [
            {
              "english": "If it rains, then if it is cloudy, the ground is wet.",
              "correct": "p \\to (r \\to q)",
              "distractors": [
                "(p \\land r) \\to q",
                "r \\to (p \\to q)",
                "p \\to (q \\to r)"
              ],
              "feedback": "Nested conditionals: \"If A then (if B then C)\" = A → (B → C). The distractor r → (p → q) reorders antecedents."
            },
            {
              "english": "Which is the contrapositive of \"If it rains, the ground is wet\"?",
              "correct": "\\sim q \\to \\sim p",
              "distractors": [
                "q \\to p",
                "\\sim p \\to \\sim q",
                "p \\to \\sim q"
              ],
              "feedback": "Contrapositive of A → B is ∼B → ∼A. So ∼q → ∼p. The distractor ∼p → ∼q is the inverse."
            },
            {
              "english": "The inverse of \"If it rains, the ground is wet\" is:",
              "correct": "\\sim p \\to \\sim q",
              "distractors": [
                "\\sim q \\to \\sim p",
                "q \\to p",
                "p \\to q"
              ],
              "feedback": "Inverse of A → B is ∼A → ∼B. So ∼p → ∼q."
            },
            {
              "english": "It rains only if ground is wet, but ground being wet is not sufficient for rain.",
              "correct": "(p \\to q) \\land \\sim(q \\to p)",
              "distractors": [
                "(q \\to p) \\land \\sim(p \\to q)",
                "p \\leftrightarrow q",
                "p \\to \\sim q"
              ],
              "feedback": "\"A only if B\" = A → B. \"B not sufficient for A\" = ∼(B → A). So (p→q) ∧ ∼(q→p)."
            },
            {
              "english": "Unless it rains, ground being wet is necessary for temperature being low.",
              "correct": "\\sim p \\to (s \\to q)",
              "distractors": [
                "p \\to (s \\to q)",
                "\\sim p \\to (q \\to s)",
                "(s \\to q) \\to \\sim p"
              ],
              "feedback": "\"Unless A, B\" = ∼A → B. B = \"wet is necessary for low temp\" = s → q. So ∼p → (s → q)."
            },
            {
              "english": "If it rains, ground is wet. Ground is not wet. Therefore, it does not rain.",
              "correct": "((p \\to q) \\land \\sim q) \\to \\sim p",
              "distractors": [
                "((p \\to q) \\land \\sim p) \\to \\sim q",
                "((p \\to q) \\land q) \\to p",
                "(p \\to q) \\to \\sim p"
              ],
              "feedback": "Modus tollens: ((A → B) ∧ ∼B) → ∼A. Valid argument form."
            },
            {
              "english": "Express this argument: If it rains, ground is wet. It does not rain. Therefore, ground is not wet.",
              "correct": "((p \\to q) \\land \\sim p) \\to \\sim q",
              "distractors": [
                "((p \\to q) \\land \\sim q) \\to \\sim p",
                "((p \\to q) \\land p) \\to q",
                "(p \\to q) \\land \\sim p"
              ],
              "feedback": "Fallacy of denying the antecedent: ((A → B) ∧ ∼A) → ∼B. INVALID argument."
            }
          ]
        },
        {
          "vars": {
            "p": "n is prime",
            "q": "n is odd",
            "r": "n > 2",
            "s": "n is composite"
          },
          "items": [
            {
              "english": "If n is prime, then if n > 2, n is odd.",
              "correct": "p \\to (r \\to q)",
              "distractors": [
                "(p \\land r) \\to q",
                "r \\to (p \\to q)",
                "p \\to (q \\to r)"
              ],
              "feedback": "Nested conditional: A → (B → C). The distractor r → (p → q) changes the order."
            },
            {
              "english": "Which is the contrapositive of \"If n is prime then n > 2\"?",
              "correct": "\\sim r \\to \\sim p",
              "distractors": [
                "r \\to p",
                "\\sim p \\to \\sim r",
                "\\sim r \\to p"
              ],
              "feedback": "Contrapositive of p → r is ∼r → ∼p. \"If n ≤ 2 then n is not prime.\""
            },
            {
              "english": "The inverse of \"If n > 2 then n is odd\" is:",
              "correct": "\\sim r \\to \\sim q",
              "distractors": [
                "\\sim q \\to \\sim r",
                "q \\to r",
                "r \\to q"
              ],
              "feedback": "Inverse of r → q is ∼r → ∼q: \"if n ≤ 2 then n is even.\""
            },
            {
              "english": "n is prime only if n is odd, but n being odd is not sufficient for n being prime.",
              "correct": "(p \\to q) \\land \\sim(q \\to p)",
              "distractors": [
                "(q \\to p) \\land \\sim(p \\to q)",
                "p \\leftrightarrow q",
                "\\sim p \\to \\sim q"
              ],
              "feedback": "\"A only if B\" = A → B. \"B not sufficient for A\" = ∼(B → A)."
            },
            {
              "english": "Unless n > 2, n being prime is necessary for n being odd.",
              "correct": "\\sim r \\to (q \\to p)",
              "distractors": [
                "r \\to (q \\to p)",
                "\\sim r \\to (p \\to q)",
                "(q \\to p) \\to \\sim r"
              ],
              "feedback": "\"Unless A, B\" = ∼A → B. B = \"prime is necessary for odd\" = q → p. So ∼r → (q → p)."
            },
            {
              "english": "If n is prime then n > 2. n ≤ 2. Therefore n is not prime.",
              "correct": "((p \\to r) \\land \\sim r) \\to \\sim p",
              "distractors": [
                "((p \\to r) \\land \\sim p) \\to \\sim r",
                "((p \\to r) \\land r) \\to p",
                "(p \\to r) \\to \\sim p"
              ],
              "feedback": "Modus tollens: ((p → r) ∧ ∼r) → ∼p. Valid argument."
            },
            {
              "english": "The converse of \"If n is prime then n > 2\" is:",
              "correct": "r \\to p",
              "distractors": [
                "\\sim p \\to \\sim r",
                "\\sim r \\to \\sim p",
                "p \\to r"
              ],
              "feedback": "Converse of A → B is B → A. So r → p. The distractor p → r is the original."
            }
          ]
        },
        {
          "vars": {
            "p": "x positive",
            "q": "x negative",
            "r": "x is zero",
            "s": "x is integer"
          },
          "items": [
            {
              "english": "If x is positive, then if x is zero, x is an integer.",
              "correct": "p \\to (r \\to s)",
              "distractors": [
                "(p \\land r) \\to s",
                "r \\to (p \\to s)",
                "p \\to (s \\to r)"
              ],
              "feedback": "Nested conditional: A → (B → C). The antecedents p and r are contradictory but the structure stands."
            },
            {
              "english": "Which is the converse of \"If x is an integer then x is positive\"?",
              "correct": "p \\to s",
              "distractors": [
                "\\sim s \\to \\sim p",
                "\\sim p \\to \\sim s",
                "s \\to p"
              ],
              "feedback": "Converse of s → p is p → s. The distractor s → p IS the original."
            },
            {
              "english": "The contrapositive of \"If x is negative then x is not zero\" is:",
              "correct": "r \\to \\sim q",
              "distractors": [
                "\\sim q \\to \\sim r",
                "\\sim r \\to q",
                "q \\to \\sim r"
              ],
              "feedback": "Original: q → ∼r. Contrapositive: ∼(∼r) → ∼q = r → ∼q. \"If x is zero then x is not negative.\""
            },
            {
              "english": "x is an integer only if x is positive or negative, but being positive is not sufficient for being an integer.",
              "correct": "(s \\to (p \\lor q)) \\land \\sim(p \\to s)",
              "distractors": [
                "(p \\to s) \\land \\sim(s \\to p)",
                "s \\leftrightarrow (p \\lor q)",
                "s \\to \\sim(p \\lor q)"
              ],
              "feedback": "\"A only if B\" = A → B: s → (p∨q). \"P not sufficient for s\" = ∼(p→s) = p∧∼s."
            },
            {
              "english": "Unless x is positive, x being an integer is necessary for x being zero.",
              "correct": "\\sim p \\to (r \\to s)",
              "distractors": [
                "p \\to (r \\to s)",
                "\\sim p \\to (s \\to r)",
                "(r \\to s) \\to p"
              ],
              "feedback": "\"Unless A, B\" = ∼A → B. B = \"integer is necessary for zero\" = r → s. So ∼p → (r → s)."
            },
            {
              "english": "x is positive and x is negative. Therefore x is zero. Express the argument.",
              "correct": "(p \\land q) \\to r",
              "distractors": [
                "(p \\land q) \\land r",
                "p \\to q \\to r",
                "p \\land q \\land \\sim r"
              ],
              "feedback": "The argument \"(premise) therefore (conclusion)\" is (premise) → (conclusion). So (p∧q) → r."
            },
            {
              "english": "The negation of \"If x is positive then x is an integer\" is:",
              "correct": "p \\land \\sim s",
              "distractors": [
                "\\sim p \\land s",
                "\\sim p \\to s",
                "p \\to \\sim s"
              ],
              "feedback": "Negation of p → s: p ∧ ∼s. Key logical equivalence: ∼(p → s) ≡ p ∧ ∼s."
            }
          ]
        },
        {
          "vars": {
            "p": "triangle equilateral",
            "q": "triangle isosceles",
            "r": "3 equal sides",
            "s": "at least 2 equal sides"
          },
          "items": [
            {
              "english": "If the triangle is equilateral, then it is isosceles.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"If A then B\" = A → B. Every equilateral triangle is isosceles."
            },
            {
              "english": "The triangle is isosceles iff it has at least 2 equal sides.",
              "correct": "q \\leftrightarrow s",
              "distractors": [
                "q \\to s",
                "s \\to q",
                "q \\land s"
              ],
              "feedback": "This is true by definition: isosceles = at least 2 equal sides."
            },
            {
              "english": "The triangle has 3 equal sides iff it is equilateral.",
              "correct": "r \\leftrightarrow p",
              "distractors": [
                "r \\to p",
                "p \\to r",
                "r \\land p"
              ],
              "feedback": "True by definition: equilateral = 3 equal sides."
            },
            {
              "english": "Having 3 equal sides is sufficient for being isosceles.",
              "correct": "r \\to q",
              "distractors": [
                "q \\to r",
                "r \\leftrightarrow q",
                "r \\land q"
              ],
              "feedback": "\"A is sufficient for B\" = A → B. So r → q."
            },
            {
              "english": "Being isosceles is necessary for being equilateral.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "\\sim p \\to q"
              ],
              "feedback": "\"A is necessary for B\" = B → A. So p → q."
            },
            {
              "english": "The triangle is neither equilateral nor has 3 equal sides.",
              "correct": "\\sim p \\land \\sim r",
              "distractors": [
                "\\sim(p \\land r)",
                "\\sim p \\lor \\sim r",
                "p \\lor r"
              ],
              "feedback": "\"Neither A nor B\" = ∼A ∧ ∼B. Since p↔r, this simplifies to just ∼p."
            },
            {
              "english": "The triangle is equilateral unless it is not isosceles.",
              "correct": "q \\to p",
              "distractors": [
                "\\sim q \\to p",
                "p \\to q",
                "p \\leftrightarrow q"
              ],
              "feedback": "\"A unless B\" = ∼B → A. B = \"not isosceles\" = ∼q. So ∼(∼q) → p = q → p."
            },
            {
              "english": "Contrapositive of \"If isosceles then at least 2 equal sides\":",
              "correct": "\\sim s \\to \\sim q",
              "distractors": [
                "s \\to q",
                "\\sim q \\to \\sim s",
                "q \\to s"
              ],
              "feedback": "Contrapositive of q → s is ∼s → ∼q."
            }
          ]
        },
        {
          "vars": {
            "p": "set is finite",
            "q": "set is countable",
            "r": "set is empty",
            "s": "set has max element"
          },
          "items": [
            {
              "english": "If a set is finite then it is countable.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "p \\land q"
              ],
              "feedback": "\"If A then B\" = A → B. Every finite set is countable."
            },
            {
              "english": "A set being finite is sufficient for having a maximum element.",
              "correct": "p \\to s",
              "distractors": [
                "s \\to p",
                "p \\leftrightarrow s",
                "\\sim p \\to s"
              ],
              "feedback": "\"A is sufficient for B\" = A → B. So p → s."
            },
            {
              "english": "The set is not countable only if the set is not finite.",
              "correct": "\\sim q \\to \\sim p",
              "distractors": [
                "\\sim p \\to \\sim q",
                "p \\to q",
                "\\sim q \\leftrightarrow \\sim p"
              ],
              "feedback": "\"A only if B\" = A → B. ∼q → ∼p. Contrapositive of p → q."
            },
            {
              "english": "The set is empty iff it has no elements.",
              "correct": "r \\leftrightarrow (\\sim p \\land \\sim q)",
              "distractors": [
                "r \\to (\\sim p \\land \\sim q)",
                "(\\sim p \\land \\sim q) \\to r",
                "r \\leftrightarrow (p \\lor q)"
              ],
              "feedback": "Using given variables: empty means not finite and not countable in some contexts. The structure tests biconditional."
            },
            {
              "english": "The set is finite or countable, but not both.",
              "correct": "(p \\lor q) \\land \\sim(p \\land q)",
              "distractors": [
                "p \\lor q",
                "p \\land q",
                "\\sim p \\land \\sim q"
              ],
              "feedback": "Exclusive OR: (p ∨ q) ∧ ∼(p ∧ q). Since every finite set is countable, p∧∼q is impossible."
            },
            {
              "english": "Being empty is necessary and sufficient for being finite and having a max element.",
              "correct": "r \\leftrightarrow (p \\land s)",
              "distractors": [
                "r \\to (p \\land s)",
                "(p \\land s) \\to r",
                "r \\land p \\land s"
              ],
              "feedback": "\"A is necessary and sufficient for B\" = A ↔ B."
            },
            {
              "english": "If not empty, then if finite, it has a max element.",
              "correct": "\\sim r \\to (p \\to s)",
              "distractors": [
                "(\\sim r \\land p) \\to s",
                "p \\to (\\sim r \\to s)",
                "\\sim r \\to (s \\to p)"
              ],
              "feedback": "Nested conditional: ∼r → (p → s)."
            },
            {
              "english": "The set is finite and not empty, and has no max element. Express this.",
              "correct": "(p \\land \\sim r) \\land \\sim s",
              "distractors": [
                "(p \\land \\sim r) \\to \\sim s",
                "p \\land \\sim r \\land s",
                "(p \\lor \\sim r) \\land \\sim s"
              ],
              "feedback": "Conjunction: p ∧ ∼r ∧ ∼s."
            }
          ]
        },
        {
          "vars": {
            "p": "graph connected",
            "q": "graph acyclic",
            "r": "graph is a tree",
            "s": "graph has n-1 edges"
          },
          "items": [
            {
              "english": "A graph is a tree iff it is connected and acyclic.",
              "correct": "r \\leftrightarrow (p \\land q)",
              "distractors": [
                "r \\to (p \\land q)",
                "(p \\land q) \\to r",
                "r \\land p \\land q"
              ],
              "feedback": "This is the definition of a tree: connected and acyclic. So r ↔ (p ∧ q)."
            },
            {
              "english": "Being connected and acyclic is sufficient for being a tree.",
              "correct": "(p \\land q) \\to r",
              "distractors": [
                "r \\to (p \\land q)",
                "(p \\land q) \\leftrightarrow r",
                "(p \\lor q) \\to r"
              ],
              "feedback": "\"A is sufficient for B\" = A → B. So (p∧q) → r."
            },
            {
              "english": "Being acyclic is necessary for a graph to be a tree.",
              "correct": "r \\to q",
              "distractors": [
                "q \\to r",
                "r \\leftrightarrow q",
                "r \\land q"
              ],
              "feedback": "\"A is necessary for B\" = B → A. So r → q. Every tree is acyclic."
            },
            {
              "english": "A graph has n-1 edges only if it is a tree.",
              "correct": "s \\to r",
              "distractors": [
                "r \\to s",
                "s \\leftrightarrow r",
                "s \\land r"
              ],
              "feedback": "\"A only if B\" = A → B. So s → r."
            },
            {
              "english": "It is not true that if a graph has n-1 edges then it is a tree.",
              "correct": "s \\land \\sim r",
              "distractors": [
                "\\sim s \\to r",
                "s \\to \\sim r",
                "\\sim s \\land r"
              ],
              "feedback": "Negation of s → r: s ∧ ∼r."
            },
            {
              "english": "A graph is a tree unless it is not acyclic.",
              "correct": "q \\to r",
              "distractors": [
                "\\sim q \\to r",
                "r \\to q",
                "r \\leftrightarrow q"
              ],
              "feedback": "\"A unless B\" = ∼B → A. B = \"not acyclic\" = ∼q. So ∼(∼q) → r = q → r."
            },
            {
              "english": "Contrapositive of \"If a graph is a tree then it has n-1 edges\":",
              "correct": "\\sim s \\to \\sim r",
              "distractors": [
                "s \\to r",
                "\\sim r \\to \\sim s",
                "r \\to s"
              ],
              "feedback": "Contrapositive of r → s is ∼s → ∼r."
            },
            {
              "english": "Being connected and acyclic together is necessary and sufficient for being a tree.",
              "correct": "r \\leftrightarrow (p \\land q)",
              "distractors": [
                "r \\to (p \\land q)",
                "(p \\land q) \\to r",
                "r \\lor (p \\land q)"
              ],
              "feedback": "\"A is necessary and sufficient for B\" = A ↔ B. This is the definition of a tree."
            }
          ]
        },
        {
          "vars": {
            "p": "sequence converges",
            "q": "sequence is bounded",
            "r": "sequence is Cauchy",
            "s": "sequence monotone"
          },
          "items": [
            {
              "english": "If a sequence is Cauchy then it is bounded.",
              "correct": "r \\to q",
              "distractors": [
                "q \\to r",
                "r \\leftrightarrow q",
                "r \\land q"
              ],
              "feedback": "\"If A then B\" = A → B. Every Cauchy sequence is bounded."
            },
            {
              "english": "A sequence being Cauchy is sufficient for it to converge.",
              "correct": "r \\to p",
              "distractors": [
                "p \\to r",
                "r \\leftrightarrow p",
                "\\sim r \\to p"
              ],
              "feedback": "\"A is sufficient for B\" = A → B. So r → p. True in complete spaces like ℝ."
            },
            {
              "english": "Being bounded is necessary for convergence.",
              "correct": "p \\to q",
              "distractors": [
                "q \\to p",
                "p \\leftrightarrow q",
                "\\sim p \\to q"
              ],
              "feedback": "\"A is necessary for B\" = B → A. So p → q. Every convergent sequence is bounded."
            },
            {
              "english": "A sequence converges iff it is Cauchy.",
              "correct": "p \\leftrightarrow r",
              "distractors": [
                "p \\to r",
                "r \\to p",
                "p \\land r"
              ],
              "feedback": "\"A iff B\" = A ↔ B. True in complete metric spaces (definition of completeness)."
            },
            {
              "english": "A sequence is monotone and bounded, but does not converge.",
              "correct": "(s \\land q) \\land \\sim p",
              "distractors": [
                "(s \\land q) \\to \\sim p",
                "s \\land q \\to \\sim p",
                "s \\land q \\land p"
              ],
              "feedback": "\"A and B but not C\" = (A ∧ B) ∧ ∼C. In ℝ, monotone bounded sequences converge, so this is false in ℝ."
            },
            {
              "english": "A sequence being monotone is sufficient for it to be bounded.",
              "correct": "s \\to q",
              "distractors": [
                "q \\to s",
                "s \\leftrightarrow q",
                "\\sim s \\to q"
              ],
              "feedback": "\"A is sufficient for B\" = A → B. So s → q. (False claim in general, but the translation matters.)"
            },
            {
              "english": "The contrapositive of \"If a sequence converges then it is bounded\" is:",
              "correct": "\\sim q \\to \\sim p",
              "distractors": [
                "q \\to p",
                "\\sim p \\to \\sim q",
                "p \\to q"
              ],
              "feedback": "Contrapositive of p → q is ∼q → ∼p."
            },
            {
              "english": "Unless a sequence is bounded, being Cauchy is not sufficient for convergence.",
              "correct": "\\sim q \\to \\sim(r \\to p)",
              "distractors": [
                "q \\to \\sim(r \\to p)",
                "\\sim q \\to (r \\to p)",
                "\\sim(r \\to p) \\to \\sim q"
              ],
              "feedback": "\"Unless A, B\" = ∼A → B. B = \"Cauchy is not sufficient for convergence\" = ∼(r → p). So ∼q → ∼(r→p)."
            }
          ]
        },
        {
          "vars": {
            "p": "system consistent",
            "q": "system complete",
            "r": "system decidable",
            "s": "system has model"
          },
          "items": [
            {
              "english": "If a system is consistent then it has a model.",
              "correct": "p \\to s",
              "distractors": [
                "s \\to p",
                "p \\leftrightarrow s",
                "p \\land s"
              ],
              "feedback": "\"If A then B\" = A → B. (Gödel’s completeness theorem: consistent ⇒ has model.)"
            },
            {
              "english": "Being complete is sufficient for being decidable.",
              "correct": "q \\to r",
              "distractors": [
                "r \\to q",
                "q \\leftrightarrow r",
                "\\sim q \\to r"
              ],
              "feedback": "\"A is sufficient for B\" = A → B. So q → r."
            },
            {
              "english": "Having a model is necessary for being consistent.",
              "correct": "p \\to s",
              "distractors": [
                "s \\to p",
                "p \\leftrightarrow s",
                "\\sim p \\to s"
              ],
              "feedback": "\"A is necessary for B\" = B → A. And \"A is sufficient for B\" = A → B. Here \"having a model is sufficient for consistency\" would be s → p. But \"having a model is necessary for consistency\" = p → s."
            },
            {
              "english": "The system is consistent and complete, or it is neither.",
              "correct": "(p \\land q) \\lor (\\sim p \\land \\sim q)",
              "distractors": [
                "(p \\lor q) \\land (\\sim p \\lor \\sim q)",
                "p \\leftrightarrow q",
                "p \\lor q"
              ],
              "feedback": "\"Both or neither\" = (A∧B) ∨ (∼A∧∼B), which is equivalent to A ↔ B."
            },
            {
              "english": "The system is consistent iff it is not the case that it is complete and has no model.",
              "correct": "p \\leftrightarrow \\sim(q \\land \\sim s)",
              "distractors": [
                "p \\to \\sim(q \\land \\sim s)",
                "\\sim(q \\land \\sim s) \\to p",
                "p \\leftrightarrow (q \\land s)"
              ],
              "feedback": "\"A iff B\" with compound B. ∼(q ∧ ∼s) ≡ ∼q ∨ s ≡ q → s. So p ↔ (q → s)."
            },
            {
              "english": "The system is decidable only if it is consistent or complete, but not necessarily both.",
              "correct": "r \\to (p \\lor q)",
              "distractors": [
                "(p \\lor q) \\to r",
                "r \\leftrightarrow (p \\lor q)",
                "r \\to (p \\land q)"
              ],
              "feedback": "\"A only if B\" = A → B. B = p ∨ q. So r → (p ∨ q). The \"or\" here is inclusive."
            },
            {
              "english": "If the system is complete, then if it is consistent, it has a model.",
              "correct": "q \\to (p \\to s)",
              "distractors": [
                "(q \\land p) \\to s",
                "p \\to (q \\to s)",
                "q \\to (s \\to p)"
              ],
              "feedback": "Nested conditional: q → (p → s)."
            },
            {
              "english": "The system does NOT have a model only if it is NOT consistent.",
              "correct": "\\sim s \\to \\sim p",
              "distractors": [
                "\\sim p \\to \\sim s",
                "p \\to s",
                "\\sim s \\leftrightarrow \\sim p"
              ],
              "feedback": "\"A only if B\" = A → B. ∼s → ∼p. Contrapositive of p → s."
            }
          ]
        },
        {
          "vars": {
            "p": "argument valid",
            "q": "premises true",
            "r": "conclusion true",
            "s": "argument sound"
          },
          "items": [
            {
              "english": "If an argument is sound then it is valid.",
              "correct": "s \\to p",
              "distractors": [
                "p \\to s",
                "s \\leftrightarrow p",
                "s \\land p"
              ],
              "feedback": "\"If A then B\" = A → B. Sound arguments are valid by definition."
            },
            {
              "english": "An argument being valid and having true premises is necessary and sufficient for being sound.",
              "correct": "s \\leftrightarrow (p \\land q)",
              "distractors": [
                "s \\to (p \\land q)",
                "(p \\land q) \\to s",
                "s \\lor (p \\land q)"
              ],
              "feedback": "Definition: sound = valid + all premises true. So s ↔ (p ∧ q)."
            },
            {
              "english": "Having true premises is necessary but not sufficient for being sound.",
              "correct": "(s \\to q) \\land \\sim(q \\to s)",
              "distractors": [
                "(q \\to s) \\land \\sim(s \\to q)",
                "s \\leftrightarrow q",
                "s \\to \\sim q"
              ],
              "feedback": "\"A is necessary for B\" = B → A: s → q. \"A is not sufficient for B\" = ∼(A → B): ∼(q → s)."
            },
            {
              "english": "If premises are true but conclusion false, the argument is not valid.",
              "correct": "((q \\land \\sim r) \\to \\sim p)",
              "distractors": [
                "((q \\land \\sim r) \\to p)",
                "(q \\to \\sim r) \\to \\sim p",
                "q \\land \\sim r \\land \\sim p"
              ],
              "feedback": "\"If (true premises and false conclusion) then not valid\" = (q∧∼r) → ∼p."
            },
            {
              "english": "The argument is valid only if whenever premises are true, conclusion is true.",
              "correct": "p \\leftrightarrow (q \\to r)",
              "distractors": [
                "p \\to (q \\to r)",
                "(q \\to r) \\to p",
                "p \\land (q \\to r)"
              ],
              "feedback": "Definition of validity: valid iff (true premises ⇒ true conclusion). So p ↔ (q → r)."
            },
            {
              "english": "It is not true that if an argument is valid then its conclusion is true.",
              "correct": "p \\land \\sim r",
              "distractors": [
                "\\sim p \\to r",
                "p \\to \\sim r",
                "\\sim p \\land r"
              ],
              "feedback": "Negation of p → r: p ∧ ∼r. An argument can be valid with a false conclusion (if premises are false)."
            },
            {
              "english": "The argument is unsound unless the premises are true.",
              "correct": "\\sim q \\to \\sim s",
              "distractors": [
                "q \\to \\sim s",
                "\\sim s \\to q",
                "\\sim q \\leftrightarrow \\sim s"
              ],
              "feedback": "\"A unless B\" = ∼B → A. \"Unsound unless premises true\" = ∼q → ∼s."
            },
            {
              "english": "If valid, then if premises are true, the argument is sound.",
              "correct": "p \\to (q \\to s)",
              "distractors": [
                "(p \\land q) \\to s",
                "q \\to (p \\to s)",
                "p \\to (s \\to q)"
              ],
              "feedback": "Nested conditional: p → (q → s). Valid ⇒ (true premises ⇒ sound)."
            }
          ]
        },
        {
          "vars": {
            "p": "number is rational",
            "q": "decimal terminates",
            "r": "decimal repeats",
            "s": "number is real"
          },
          "items": [
            {
              "english": "If a decimal terminates then the number is rational.",
              "correct": "q \\to p",
              "distractors": [
                "p \\to q",
                "q \\leftrightarrow p",
                "q \\land p"
              ],
              "feedback": "\"If A then B\" = A → B. Terminating decimals are rational."
            },
            {
              "english": "A number is rational iff its decimal terminates or repeats.",
              "correct": "p \\leftrightarrow (q \\lor r)",
              "distractors": [
                "p \\to (q \\lor r)",
                "(q \\lor r) \\to p",
                "p \\leftrightarrow (q \\land r)"
              ],
              "feedback": "True equivalence: rational numbers have terminating or repeating decimals."
            },
            {
              "english": "The decimal terminating is sufficient for the number being rational.",
              "correct": "q \\to p",
              "distractors": [
                "p \\to q",
                "q \\leftrightarrow p",
                "\\sim q \\to p"
              ],
              "feedback": "\"A is sufficient for B\" = A → B. So q → p."
            },
            {
              "english": "The decimal repeating is sufficient for the number being rational.",
              "correct": "r \\to p",
              "distractors": [
                "p \\to r",
                "r \\leftrightarrow p",
                "\\sim r \\to p"
              ],
              "feedback": "\"A is sufficient for B\" = A → B. So r → p."
            },
            {
              "english": "Neither terminating nor repeating decimals are necessary for being real, but being rational is sufficient.",
              "correct": "(\\sim(s \\to q) \\land \\sim(s \\to r)) \\land (p \\to s)",
              "distractors": [
                "(s \\to q) \\land (s \\to r) \\land (p \\to s)",
                "(q \\lor r) \\to s",
                "s \\to (p \\land (q \\lor r))"
              ],
              "feedback": "Not necessary: ∼(s→q) ∧ ∼(s→r). Sufficient: p → s."
            },
            {
              "english": "The decimal neither terminates nor repeats, yet the number is real.",
              "correct": "(\\sim q \\land \\sim r) \\land s",
              "distractors": [
                "(\\sim q \\land \\sim r) \\to s",
                "\\sim q \\land \\sim r \\land \\sim s",
                "(q \\lor r) \\land s"
              ],
              "feedback": "Conjunction: ∼q ∧ ∼r ∧ s. Irrational numbers are real."
            },
            {
              "english": "If the number is rational, then if the decimal does not terminate, it repeats.",
              "correct": "p \\to (\\sim q \\to r)",
              "distractors": [
                "(p \\land \\sim q) \\to r",
                "\\sim q \\to (p \\to r)",
                "p \\to (r \\to \\sim q)"
              ],
              "feedback": "Nested conditional: p → (∼q → r). \"If rational, then if not terminating, it repeats.\""
            },
            {
              "english": "The decimal terminates if and only if the decimal does not repeat (given the number is rational).",
              "correct": "(p \\to (q \\leftrightarrow \\sim r))",
              "distractors": [
                "p \\to (q \\leftrightarrow r)",
                "q \\leftrightarrow \\sim r",
                "p \\to (q \\lor r)"
              ],
              "feedback": "Conditional biconditional: p → (q ↔ ∼r). Given rationality, terminating iff not repeating."
            }
          ]
        }
      ]
    }
  ]
};
