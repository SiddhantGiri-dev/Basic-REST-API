import express from "express";
import mongoose from "mongoose";
import { getUsers, createUser } from "./crud.js";

const app = express();
const port = 3000;

await mongoose.connect("mongodb://127.0.0.1:27017/crudDB");

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hellow, World!");
  res.end();
});

app.route("/users").get(async (req, res) => {
  const filter = req.body?.filter;
  let users;

  if (filter) {
    users = await getUsers(filter);
  } else {
    users = await getUsers({});
  }

  if (users) {
    res.statusCode = 200;
    res.json({ users });
  } else {
    res.statusCode = 500;
    res.send("Sorry. An unexpected error occured");
  }
});

app.listen(port, (err) => {
  if (err) {
    console.error(err);
  } else {
    console.log(`App listening at http://localhost:${port}`);
  }
});
