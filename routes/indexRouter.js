const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

const links = [
  { href: "/", text: "Home" },
  { href: "/new", text: "Add Message" },
];

const { Router } = require("express");

const indexRouter = Router();

indexRouter.get("/", (req, res) =>
  res.render("index", { links: links, messages: messages }),
);
indexRouter.get("/new", (req, res) => res.render("form", { links: links }));
indexRouter.post("/new", (req, res) => {
  messages.push({
    text: req.body.message,
    user: req.body.authorName,
    added: new Date(),
  });
  res.redirect("/");
});

module.exports = indexRouter;
