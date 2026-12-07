const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

const items = [
  {
    id: 1,
    name: "Brock Purdy",
    team: "San Francisco 49ers",
    description: "5th season as starter and with 49ers.",
    passingYards: 2624,
    touchdowns: 23,
    interceptions: 5,
    passerRating: 118.2
  },
  {
    id: 2,
    name: "Joe Burrow",
    team: "Cincinnati Bengals",
    description: "7th season as starter and with Bengals.",
    passingYards: 3095,
    touchdowns: 29,
    interceptions: 6,
    passerRating: 116.7
  },
  {
    id: 3,
    name: "Patrick Mahomes",
    team: "Kansas City Chiefs",
    description: "9th season as starter, 9th season with Chiefs.",
    passingYards: 2709,
    touchdowns: 22,
    interceptions: 4,
    passerRating: 108.3
  },
  {
    id: 4,
    name: "Jared Goff",
    team: "Detroit Lions",
    description: "11th season as starter, 6th season with Lions.",
    passingYards: 2716,
    touchdowns: 20,
    interceptions: 4,
    passerRating: 107.7
  },
  {
    id: 5,
    name: "Trevor Lawrence",
    team: "Jacksonville Jaguars",
    description: "6th season as starter and with Jaguars.",
    passingYards: 2585,
    touchdowns: 22,
    interceptions: 7,
    passerRating: 105.1
  },
  {
    id: 6,
    name: "C.J. Stroud",
    team: "Houston Texans",
    description: "4th season as starter and with Texans.",
    passingYards: 2656,
    touchdowns: 22,
    interceptions: 4,
    passerRating: 103.6
  },
  {
    id: 7,
    name: "Geno Smith",
    team: "New York Jets",
    description: "14th NFL season, back with the Jets who drafted him in 2013.",
    passingYards: 2402,
    touchdowns: 15,
    interceptions: 3,
    passerRating: 102.8
  },
  {
    id: 8,
    name: "Dak Prescott",
    team: "Dallas Cowboys",
    description: "11th season as starter and with Cowboys.",
    passingYards: 3049,
    touchdowns: 25,
    interceptions: 6,
    passerRating: 101.0
  },
  {
    id: 9,
    name: "Drake Maye",
    team: "New England Patriots",
    description: "3rd season as starter and with Patriots.",
    passingYards: 2330,
    touchdowns: 18,
    interceptions: 11,
    passerRating: 97.0
  },
  {
    id: 10,
    name: "Jordan Love",
    team: "Green Bay Packers",
    description: "4th season as starter, 7th season with Packers.",
    passingYards: 2838,
    touchdowns: 20,
    interceptions: 7,
    passerRating: 96.9
  }
];

let nextId = items.length + 1;

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/api/items", (req, res) => {
  res.status(200).json(items);
});

app.get("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((currentItem) => currentItem.id === id);

  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  res.status(200).json(item);
});

app.post("/api/items", (req, res) => {
  const newItem = {
    ...req.body,
    id: nextId,
  };

  nextId += 1;
  items.push(newItem);

  res.status(201).json(newItem);
});

app.put("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex((currentItem) => currentItem.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Item not found" });
  }

  const updatedItem = {
    ...items[index],
    ...req.body,
    id,
  };

  items[index] = updatedItem;

  res.status(200).json(updatedItem);
});

app.delete("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex((currentItem) => currentItem.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Item not found" });
  }

  const [deletedItem] = items.splice(index, 1);

  res.status(200).json(deletedItem);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`API listening on port ${PORT}`);
});
