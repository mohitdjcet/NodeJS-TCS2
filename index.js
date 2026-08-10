import express from "express";

const app = express();

const logger = (req,res,next)=>{
  console.log(`${req.method} ${req.url}`);
  next();
}

// app.use(logger)
// app.use(express.json());
app.use(express.urlencoded({extended:true}))

let users = [
  { id: 1, name: "Mohit" },
  { id: 2, name: "Rahul" },
];

app.post("/form",(req,res)=>{
  console.log(req.body);
  res.send("Form Data Received")
})

app.get("/", (req, res) => {
  res.json({
    msg: "User Fetch Data",
    data: users,
  });
});

app.post("/add-user", (req, res) => {
  const user = req.body;

  res.json({
    message: "User added successfully",
    user: user,
  });
});

app.put("/update-user/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const newName = req.body.name;

  const user = users.find((u) => u.id === userId);

  if (user) {
    user.name = newName;
    res.json({
      message: "User Updated successfully",
      users,
    });
  } else {
    res.status(404).json({
      message: "User not found",
    });
  }
});

app.delete("/delete-user/:id", (req, res) => {
  const userId = parseInt(req.params.id);

  const newUser = users.filter((u) => u.id !== userId);

  if (newUser.length !== users.length) {
    users = newUser;
    res.json({
      message: "User Deleted fine",
      users,
    });
  } else {
    res.status(404).json({
      message: "User not found",
    });
  }
});

app.listen(3001, () => {
  console.log("Server is running on port 3001");
});
