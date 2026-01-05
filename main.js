import express from "express";
import ejs from "ejs";
import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const app = express();

// All texts are centralized here so you can change them in one place
export const texts = {
  siteName: "Sneat",
  index: {
    pageTitle: "Dashboard",
    welcomeTitle: "Congratulations John! 🎉",
    welcomeBody:
      "You have done 72% more sales today.<br />Check your new badge in your profile.",
  },
  login: {
    pageTitle: "Login",
    heading: "Welcome to Sneat! 👋",
    subheading: "Please sign-in to your account and start the adventure",
    submitButton: "Login",
    signupPrompt: "New on our platform?",
    signupLink: "Create an account",
  },
  signup: {
    pageTitle: "Register",
    heading: "Adventure starts here 🚀",
    subheading: "Make your app management easy and fun!",
    submitButton: "Sign up",
    loginPrompt: "Already have an account?",
    loginLink: "Sign in instead",
  },
  reset: {
    pageTitle: "Forgot Password",
    heading: "Forgot Password? 🔒",
    subheading:
      "Enter your email and we'll send you instructions to reset your password",
    button: "Send Reset Link",
    backLink: "Back to login",
  },
  error: {
    pageTitle: "Error",
    code: "404",
    heading: "Page Not Found️ ⚠️",
    subheading: "we couldn't find the page you are looking for",
    backHome: "Back to home",
  },
  profile: {
    pageTitle: "Account settings",
    deleteTitle: "Are you sure you want to delete your account?",
    deleteBody:
      "Once you delete your account, there is no going back. Please be certain.",
  },
  tables: {
    pageTitle: "Tables",
  },
};

app.use(express.static(__dirname));

async function renderTemplate(res, templateName, pageKey, statusCode = 200) {
  try {
    const templateUrl = new URL(`./${templateName}.html`, import.meta.url);
    const template = await fs.readFile(templateUrl, "utf8");
    const html = ejs.render(template, { texts, page: pageKey });
    res.status(statusCode).send(html);
  } catch (err) {
    console.error(`Error rendering template ${templateName}:`, err);
    res.status(500).send("Server error");
  }
}

// Dashboard
app.get(["/", "/index.html"], (req, res) =>
  renderTemplate(res, "index", "index")
);

// Auth pages
app.get(["/login", "/login.html"], (req, res) =>
  renderTemplate(res, "login", "login")
);

app.get(["/signup", "/signup.html"], (req, res) =>
  renderTemplate(res, "signup", "signup")
);

app.get(["/reset", "/reset.html"], (req, res) =>
  renderTemplate(res, "reset", "reset")
);

// Other pages
app.get(["/profile", "/profile.html"], (req, res) =>
  renderTemplate(res, "profile", "profile")
);

app.get(["/tables", "/tables.html"], (req, res) =>
  renderTemplate(res, "tables", "tables")
);

// 404 handler
app.use((req, res) => {
  renderTemplate(res, "error", "error", 404);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
