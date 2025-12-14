#!/usr/bin/env node

import boxen from "boxen";
import chalk from "chalk";
import figlet from "figlet";
import gradient from "gradient-string";
import inquirer from "inquirer";
import open from "open";

console.clear();

const titleText = figlet.textSync("Swayam", {
    font: "Standard"
});

console.log(gradient.pastel.multiline(titleText));
console.log();

const profile = {
    fullName: chalk.bold.white("             Swayam Srivastava"),
    username: chalk.hex("#00FF00")("@swayamsri12"),
    role: chalk.white("Web Developer & DSA Enthusiast"),
    techStack: chalk.hex("#FFD700")("C++, Java, React, JavaScript, HTML/CSS"),
    highlight: chalk.white("Alzheimer's Detection (Microsoft Imagine Cup)"),
    links: {
        twitter: chalk.cyan("https://x.com/swayam_05?s=21"),
        github: chalk.cyan("https://github.com/DGS0532"),
        linkedin: chalk.cyan("https://www.linkedin.com/in/swayamsri12"),
        card: chalk.white("npx swayamsri12")
    }
};

const labels = {
    role: chalk.white.bold("       Work:"),
    skills: chalk.white.bold("     Skills:"),
    project: chalk.white.bold("    Project:"),
    twitter: chalk.white.bold("    Twitter:"),
    github: chalk.white.bold("     GitHub:"),
    linkedin: chalk.white.bold("   LinkedIn:"),
    card: chalk.white.bold("       Card:")
};

const cardContent = `
${profile.fullName} / ${profile.username}

${labels.role}  ${profile.role}
${labels.skills}  ${profile.techStack}
${labels.project}  ${profile.highlight}

${labels.twitter}  ${profile.links.twitter}
${labels.github}  ${profile.links.github}
${labels.linkedin}  ${profile.links.linkedin}

${labels.card}  ${profile.links.card}
`;

const cardStyle = {
    padding: 1,
    margin: 1,
    borderStyle: "double",
    borderColor: "cyan",
    backgroundColor: "#111"
};

console.log(boxen(cardContent, cardStyle));

async function showMenu() {
    const { selection } = await inquirer.prompt([
        {
            type: "list",
            name: "selection",
            message: "What would you like to do?",
            choices: [
                { name: `Send me an ${chalk.green.bold("email")}?`, value: "email" },
                { name: `View my ${chalk.magenta.bold("GitHub")} profile?`, value: "github" },
                { name: `View my ${chalk.blue.bold("LinkedIn")} profile?`, value: "linkedin" },
                { name: "Just quit.", value: "exit" }
            ]
        }
    ]);

    if (selection === "email") {
        open("mailto:swayamsri05@gmail.com");
    } else if (selection === "github") {
        open("https://github.com/DGS0532");
    } else if (selection === "linkedin") {
        open("https://www.linkedin.com/in/swayamsri12");
    } else {
        console.log("Have a nice day! 👋");
    }
}

showMenu();