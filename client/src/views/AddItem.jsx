import { useState } from "react";
import { useNavigate } from "react-router";
import { createItem } from "../api";

const teamOptions = [
  "Arizona Cardinals",
  "Atlanta Falcons",
  "Baltimore Ravens",
  "Buffalo Bills",
  "Carolina Panthers",
  "Chicago Bears",
  "Cincinnati Bengals",
  "Cleveland Browns",
  "Dallas Cowboys",
  "Denver Broncos",
  "Detroit Lions",
  "Green Bay Packers",
  "Houston Texans",
  "Indianapolis Colts",
  "Jacksonville Jaguars",
  "Kansas City Chiefs",
  "Las Vegas Raiders",
  "Los Angeles Chargers",
  "Los Angeles Rams",
  "Miami Dolphins",
  "Minnesota Vikings",
  "New England Patriots",
  "New Orleans Saints",
  "New York Giants",
  "New York Jets",
  "Philadelphia Eagles",
  "Pittsburgh Steelers",
  "San Francisco 49ers",
  "Seattle Seahawks",
  "Tampa Bay Buccaneers",
  "Tennessee Titans",
  "Washington Commanders",
];

export default function AddItem({ onAddItem }) {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [team, setTeam] = useState("");
  const [description, setDescription] = useState("");
  const [passingYards, setPassingYards] = useState("");
  const [touchdowns, setTouchdowns] = useState("");
  const [interceptions, setInterceptions] = useState("");
  const [passerRating, setPasserRating] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();

    const newItem = {
      name,
      team,
      description,
      passingYards: Number(passingYards),
      touchdowns: Number(touchdowns),
      interceptions: Number(interceptions) || 0,
      passerRating: Number(passerRating) || 0,
    };

    setSubmitError(null);
    setSubmitting(true);

    try {
      const createdItem = await createItem(newItem);
      onAddItem(createdItem);
      navigate("/");
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <h1>Add a Quarterback</h1>
      <p>Add a quarterback to the tracker.</p>

      <form className="add-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label htmlFor="qb-name">Full Name</label>
          <input
            id="qb-name"
            type="text"
            required
            placeholder="Patrick Mahomes"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div className="form-row">
          <label htmlFor="qb-team">Team</label>
          <select
            id="qb-team"
            required
            value={team}
            onChange={(event) => setTeam(event.target.value)}
          >
            <option value="" disabled>
              Select a team
            </option>
            {teamOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label htmlFor="qb-passing-yards">Passing Yards</label>
          <input
            id="qb-passing-yards"
            type="number"
            required
            min="0"
            placeholder="4183"
            value={passingYards}
            onChange={(event) => setPassingYards(event.target.value)}
          />
        </div>

        <div className="form-row">
          <label htmlFor="qb-touchdowns">Touchdowns</label>
          <input
            id="qb-touchdowns"
            type="number"
            required
            min="0"
            placeholder="27"
            value={touchdowns}
            onChange={(event) => setTouchdowns(event.target.value)}
          />
        </div>

        <div className="form-row">
          <label htmlFor="qb-interceptions">Interceptions</label>
          <input
            id="qb-interceptions"
            type="number"
            min="0"
            placeholder="11"
            value={interceptions}
            onChange={(event) => setInterceptions(event.target.value)}
          />
        </div>

        <div className="form-row">
          <label htmlFor="qb-passer-rating">Passer Rating</label>
          <input
            id="qb-passer-rating"
            type="number"
            min="0"
            step="0.1"
            placeholder="100.8"
            value={passerRating}
            onChange={(event) => setPasserRating(event.target.value)}
          />
        </div>

        <div className="form-row">
          <label htmlFor="qb-notes">Notes</label>
          <textarea
            id="qb-notes"
            maxLength={280}
            rows={4}
            placeholder="Optional note about this quarterback"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>

        {submitError && <p>Something went wrong: {submitError}</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? "Adding..." : "Add Quarterback"}
        </button>
      </form>
    </>
  );
}
