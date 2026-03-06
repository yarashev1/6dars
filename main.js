const fs = require("node:fs");
const express = require("express");
const path = require("nodde:path")
const app = express();

app.set("view engine", "ejs");
app.use(express.json());

app.use("/public",express.static(path.join(process.cwd(), "public")));

app.get("/", (req, res) => {
  const data = JSON.parse(fs.readFileSync("./data/tasks.json"));

   res.render("index",{data});
});


app.get("/tasks", (req, res) => {
  const data = JSON.parse(fs.readFileSync("./data/tasks.json"));

  res.json({
    success: true,
    data,
  });
});

app.get("/tasks/:id", (req, res) => {
  const taskId = req.params.id;
  const data = JSON.parse(fs.readFileSync("./data/tasks.json"));

  const task = data.find((el) => el.id == taskId);

  if (!task) {
    res.status(404).send({
      message: `Berilgan ID: ${taskId} topilmadi`,
    });
    return;
  }

  res.json({
    success: true,
    data: task,
  });
});

app.post("/tasks", (req, res) => {
  const { userId, title, completed } = req.body;

  if (!userId || !title || !completed?.toString()) {
    res.status(400).json({
      message: "Berilgan field'lar to'liq emas",
    });
    return;
  }

  const data = JSON.parse(fs.readFileSync("./data/tasks.json"));

  const lastTask = data.sort((a, b) => a.id - b.id).at(-1);

  const newTask = {
    id: (lastTask?.id || 0) + 1,
    userId,
    title,
    completed,
  };

  data.push(newTask);

  fs.writeFileSync("./data/tasks.json", JSON.stringify(data, null, 2));

  res.status(201).json({
    success: true,
    data: newTask,
  });
});

app.put("/tasks/:id", (req, res) => {
  const taskId = req.params.id;
  const { userId, title, completed } = req.body;

  if (!userId || !title || !completed?.toString()) {
    res.status(400).json({
      message: "Berilgan field'lar to'liq emas",
    });
    return;
  }

  const data = JSON.parse(fs.readFileSync("./data/tasks.json"));
  const taskIndex = data.findIndex((el) => el.id == taskId);

  if (taskIndex === -1) {
    res.status(404).send({
      message: `Berilgan ID: ${taskId} topilmadi`,
    });
    return;
  }

  const updatedTask = {
    id: Number(taskId),
    userId,
    title,
    completed,
  };

  data.splice(taskIndex, 1, updatedTask);

  fs.writeFileSync("./data/tasks.json", JSON.stringify(data, null, 2));

  res.status(204).send();
});


app.patch("/tasks/:id", (req, res) => {
  const taskId = req.params.id;
  const { userId} = req.body;

  if (!userId || !title || !completed?.toString()) {
    res.status(400).json({
      message: "Berilgan field'lar to'liq emas",
    });
    return;
  }

  const data = JSON.parse(fs.readFileSync("./data/tasks.json"));
  const taskIndex = data.findIndex((el) => el.id == taskId);

  if (taskIndex === -1) {
    res.status(404).send({
      message: `Berilgan ID: ${taskId} topilmadi`,
    });
    return;
  }

  const updatedTask = {
    id: Number(taskId),
    userId,
    title,
    completed,
  };

  data.splice(taskIndex, 1, updatedTask);

  fs.writeFileSync("./data/tasks.json", JSON.stringify(data, null, 2));

  res.status(204).send();
});

app.delete("/tasks/:id", (req, res) => {
  const taskId = req.params.id;
  const data = JSON.parse(fs.readFileSync("./data/tasks.json"));

  const taskIndex = data.findIndex((el) => el.id == taskId);

  if (taskIndex === -1) {
    res.status(404).send({
      message: `Berilgan ID: ${taskId} topilmadi`,
    });
    return;
  }

  data.splice(taskIndex, 1);

  fs.writeFileSync("./data/tasks.json", JSON.stringify(data, null, 2));

  res.status(204).send();
});

app.listen(3000, () => {
  console.log(`Running on ${3000}`);
});
