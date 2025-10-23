import express from "express";
import mongoose from "mongoose";
import {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
} from "./crud.js";

const app = express();
const port = 3000;

await mongoose.connect("mongodb://127.0.0.1:27017/crudDB");

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hellow, World!");
  res.end();
});

app
  .route("/users")
  .get(async (req, res) => {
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
      res.send("Sorry. An unexpected error occured!");
    }
  })
  .post(async (req, res) => {
    const newUser = req.body?.newUser;

    if (newUser) {
      let createdNewUser = await createUser(
        newUser.name,
        newUser.username,
        newUser.password
      );

      if (createdNewUser) {
        res.statusCode = 200;
        res.json(createdNewUser);
      } else {
        res.statusCode = 500;
        res.send("Sorry. An unexpected error occured!");
      }
    } else {
      res.statusCode = 400;
      res.send("New user's data not provided!");
    }
  });

app
  .route("/users/:username")
  .get(async (req, res) => {
    const user = await getUser(req.params.username);

    if (user) {
      res.statusCode = 200;
      res.json(user);
    } else {
      res.statusCode = 404;
      res.send("Couldn't find the user!");
    }3
  })
  .put(async (req, res) => {
    const newData = req.body.newData;

    const response = await updateUser(req.params.username, newData);

    if (response) {
      res.statusCode = 200;
      res.json(response);
    } else {
      res.statusCode = 500;
      res.send("Sorry. Something went wrong!");
    }
  })
  .delete(async (req, res) => {
    const username = req.params.username;
    const response = await deleteUser(username);

    if (response) {
      res.statusCode = 200;
      res.json(response);
    } else {
      res.statusCode = 500;
      res.send("Sorry. Something went wrong!");
    }
  });

app.listen(port, (err) => {
  if (err) {
    console.error(err);
  } else {
    console.log(`App listening at http://localhost:${port}`);
  }
});
