import { io } from "socket.io-client";
import * as readline from "readline";
import chalk from "chalk";

const socket = io("http://localhost:3000");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let userName = "";

rl.question(chalk.blue("Please Enter Your Name:"), (answer) => {
  userName = answer || "Anonymous";

  console.log(chalk.green(`${userName}がインしたお`));

  rl.on("line", (input) => {
    if (input.trim().length > 0) {
      socket.emit("message", { user: userName, text: input });
      console.log(chalk.gray(`You: ${input}`));
    }
  });
});

socket.on("message", (data: { user: string; text: string }) => {
  console.log(`${chalk.yellow(data.user)}: ${data.text}`);
});

socket.on("connect_error", (err) => {
  console.error(chalk.red("Not Connection to Server"));
});
