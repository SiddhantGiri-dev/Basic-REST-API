import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hellow, World!");
  res.end();
});

app.get("/users", (req, res) => {
  res.statusCode = 200;
  res.json({ users: "Users here" });
});

app.listen(port, (err) => {
  if (err) {
    console.error(err);
  } else {
    console.log(`App listening at http://localhost:${port}`);
  }
});
