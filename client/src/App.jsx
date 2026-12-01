import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
import Header from "./components/Header.jsx";
import Home from "./views/Home.jsx";
import About from "./views/About.jsx";
import AddItem from "./views/AddItem.jsx";
import { loadItems } from "./api";
import "./App.css";

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedTeam, setSelectedTeam] = useState(() => {
    return localStorage.getItem("selectedTeam") || "all";
  });

  const [favoriteIds, setFavoriteIds] = useState(() => {
    const saved = localStorage.getItem("favoriteItemIds");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    let isActive = true;

    loadItems()
      .then((data) => {
        if (isActive) {
          setItems(data);
        }
      })
      .catch((err) => {
        if (isActive) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (isActive) {
          setLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("favoriteItemIds", JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  function handleTeamChange(event) {
    const team = event.target.value;
    setSelectedTeam(team);
    localStorage.setItem("selectedTeam", team);
  }

  function handleToggleFavorite(itemId) {
    setFavoriteIds((currentIds) =>
      currentIds.includes(itemId)
        ? currentIds.filter((id) => id !== itemId)
        : [...currentIds, itemId]
    );
  }

  function handleAddItem(newItem) {
    setItems((currentItems) => [...currentItems, newItem]);
  }

  const teams = [...new Set(items.map((item) => item.team))];

  const filteredItems =
    selectedTeam === "all"
      ? items
      : items.filter((item) => item.team === selectedTeam);

  return (
    <>
      <Header />

      <main className="content-width">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                filteredItems={filteredItems}
                teams={teams}
                selectedTeam={selectedTeam}
                onTeamChange={handleTeamChange}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
                loading={loading}
                error={error}
              />
            }
          />
          <Route path="/about" element={<About />} />
          <Route
            path="/add"
            element={<AddItem onAddItem={handleAddItem} />}
          />
        </Routes>
      </main>

      <footer>
        <div className="content-width">
          <p>&copy; 2026 NFL QB Tracker</p>
        </div>
      </footer>
    </>
  );
}
