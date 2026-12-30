import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const input = readdirSync("/input")[0];
const lines = readFileSync("/input/" + input, "utf8").split("\n");
lines.pop();
const matching = { ")": "(", "]": "[", "}": "{" };
const answers = [];
for (const line of lines) {
  const stack = [];
  let balanced = true;
  for (const character of line) {
    if (character === "(" || character === "[" || character === "{") {
      stack.push(character);
    } else if (matching[character]) {
      if (stack.pop() !== matching[character]) {
        balanced = false;
        break;
      }
    }
  }
  answers.push(balanced && stack.length === 0 ? "true" : "false");
}
writeFileSync("/output/" + input.replace(/\.in$/, ".out"), answers.join("\n") + "\n");
