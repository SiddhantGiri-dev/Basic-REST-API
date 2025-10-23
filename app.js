import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send("Hellow, World!");
    res.end();
});

app.listen(port, (err) => {
    if (err) {
        console.error(err);
    } else {
        console.log(`App listening at http://localhost:${port}`);
    }
})