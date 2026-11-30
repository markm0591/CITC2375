export const items = [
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

export function getItemById(id) {
  return items.find((item) => item.id === id);
}

export function getItemsByCategory(team) {
  return items.filter((item) => item.team === team);
}

export function getAverageRating() {
  const total = items.reduce((sum, item) => sum + item.passerRating, 0);
  return total / items.length;
}
