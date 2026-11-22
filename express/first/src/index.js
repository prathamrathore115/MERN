const express = require("express");
const PORT = 3000;
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("hello world");
});

app.post("/user", (req, res) => {
  res.send(req.body);

  app.get("/user", (req1, res2) => {
    res2.send(JSON.stringify(req.body));
  });

});

app.listen(PORT, () => {
  console.log("Server is online");
});
