import ItemList from "../components/ItemList.jsx";

export default function Home({
  filteredItems,
  teams,
  selectedTeam,
  onTeamChange,
  favoriteIds,
  onToggleFavorite,
  loading,
  error,
}) {
  return (
    <>
      <h1>Top NFL 2026 Quarterbacks Tracker</h1>

      <section>
        <h2>Current Top Quarterbacks</h2>
        <p>
          A running list of the NFL's top-performing quarterbacks this
          season, with career <strong>per-game</strong> averages tracked
          here for quick reference and comparison.
        </p>

        <div className="form-row">
          <label htmlFor="team-filter">Filter by Team</label>
          <select
            id="team-filter"
            value={selectedTeam}
            onChange={onTeamChange}
          >
            <option value="all">All Teams</option>
            {teams.map((team) => (
              <option key={team} value={team}>
                {team}
              </option>
            ))}
          </select>
        </div>

        {loading && <p>Loading quarterbacks...</p>}
        {error && <p>Something went wrong: {error}</p>}

        {!loading && !error && (
          <ItemList
            items={filteredItems}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      </section>

      <section>
        <img
          className="featured-img"
          src="/images/footballinfield.jpg"
          alt="Football laying in field"
        />
        <p>
          References:
          <br />
          <a
            href="https://www.pro-football-reference.com/"
            target="_blank"
            rel="noreferrer"
          >
            Pro Football Reference Website.
          </a>
        </p>
      </section>
    </>
  );
}
