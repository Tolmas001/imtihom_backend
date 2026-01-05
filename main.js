import express from "express";
import ejs from "ejs";
import { promises as fs } from "fs";

const app= express()
const PORT=3000

const texts = {
  siteName: "public",
  index: {
    pageTitle: "Boshqaruv paneli",
    welcomeTitle: "Tabriklaymiz, Tolmas!",
    welcomeBody:
      "Bugun savdolar 72% ga oshdi.<br />Profilingizda yangi belgini tekshirib ko‘ring.",
  },
  login: {
    pageTitle: "Kirish",
    heading: "Sneat platformasiga xush kelibsiz!",
    subheading: "Hisobingizga kiring va sarguzashtni boshlang",
    submitButton: "Kirish",
    signupPrompt: "Platformamizda yangimisiz?",
    signupLink: "Hisob yaratish",
  },
  signup: {
    pageTitle: "Ro‘yxatdan o‘tish",
    heading: "Sarguzasht shu yerdan boshlanadi",
    subheading: "Ilovangizni boshqarishni oson va qiziqarli qiling!",
    submitButton: "Ro‘yxatdan o‘tish",
    loginPrompt: "Allaqachon hisobingiz bormi?",
    loginLink: "Kirish",
  },
  reset: {
    pageTitle: "Parolni unutdingizmi",
    heading: "Parolni unutdingizmi?",
    subheading:
      "Email manzilingizni kiriting, biz parolni tiklash bo‘yicha ko‘rsatmalar yuboramiz",
    button: "Tiklash havolasini yuborish",
    backLink: "Kirish sahifasiga qaytish",
  },
  error: {
    pageTitle: "Xatolik",
    code: "404",
    heading: "Sahifa topilmadi",
    subheading: "Siz qidirayotgan sahifa topilmadi",
    backHome: "Bosh sahifaga qaytish",
  },
  profile: {
    pageTitle: "Hisob sozlamalari",
    deleteTitle: "Hisobingizni o‘chirishga ishonchingiz komilmi?",
    deleteBody:
      "Hisob o‘chirilgandan so‘ng uni qayta tiklab bo‘lmaydi. Iltimos, ishonch hosil qiling.",
  },
  tables: {
    pageTitle: "Jadvallar",
    projects: [
      {
        name: "Angular loyihasi",
        client: "Jovlon Mamatov",
        status: "Faol",
        statusClass: "primary",
      },
      {
        name: "React loyihasi",
        client: "Jamshiddin Bobojpnov",
        status: "Yakunlangan",
        statusClass: "success",
      },
      {
        name: "VueJs loyihasi",
        client: "Tolmas O'rinov",
        status: "Rejalashtirilgan",
        statusClass: "info",
      },
      {
        name: "Bootstrap loyihasi",
        client: "Sardor Sunnatullayev",
        status: "Kutilmoqda",
        statusClass: "warning",
      },
    ],
  },
};


app.use("/css", express.static("css"));
app.use("/js", express.static("js"));
app.use("/libs", express.static("libs"));
app.use("/fonts", express.static("fonts"));
app.use("/img", express.static("img"));

app.get(["/", "/index", "/index.html"], async (req, res) => {
  const view = await fs.readFile("./index.html", "utf8");
  const html = ejs.render(view, { texts });
  res.send(html);
});
app.get("/error.html", async (req, res) => {
  const view = await fs.readFile("./error.html", "utf8");
  const html = ejs.render(view, { texts });
  res.send(html);
});
app.get("/profile.html", async (req, res) => {
  const view = await fs.readFile("./profile.html", "utf8");
  const html = ejs.render(view, { texts,
    name:"Tolmas",
    phone:"UZ (+998)",
    number:"88 888 88 88"
   });

  res.send(html);
});
app.get("/login.html", async (req, res) => {
  const view = await fs.readFile("./login.html", "utf8");
  const html = ejs.render(view, { texts });
  res.send(html);
});
app.get("/reset.html", async (req, res) => {
  const view = await fs.readFile("./reset.html", "utf8");
  const html = ejs.render(view, { texts });
  res.send(html);
});
app.get("/signup.html", async (req, res) => {
  const view = await fs.readFile("./signup.html", "utf8");
  const html = ejs.render(view, { texts });
  res.send(html);
});
app.get("/tables.html", async (req, res) => {
  const view = await fs.readFile("./tables.html", "utf8");
  const html = ejs.render(view, { texts });
  res.send(html);
});

app.listen(PORT,()=>{
    console.log(`server on:${PORT}`);
    
})