import { useState, useEffect } from "react";
import './App.css';
import ScoreBoard from './components/ScoreBoard';
import CardGrid from './components/CardGrid';

function App() {
  const [cards, setCards] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [clickedCards, setClickedCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPokemonCards();
  }, []);

  const fetchPokemonCards = async () => {
    setLoading(true);
    const pokemonIds = Array.from({ length: 12 }, (_, i) => i + 1);

    try {
      const promises = pokemonIds.map(id =>
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then(res => res.json())
      );

      const results = await Promise.all(promises);

      const pokemonCards = results.map(pokemon => ({
        id: pokemon.id,
        name: pokemon.name,
        image: pokemon.sprites.other['official-artwork'].front_default
      }));

      setCards(pokemonCards);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching Pokemon:', error);
      setLoading(false);
    }
  };

  const shuffleCards = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const handleCardClick = (id) => {
    if (clickedCards.includes(id)) {
      setScore(0);
      setClickedCards([]);
    } else {
      const newScore = score + 1;
      setScore(newScore);
      setClickedCards([...clickedCards, id]);

      if (newScore > bestScore) {
        setBestScore(newScore);
      }
    }

    setCards(shuffleCards(cards));
  };

  if (loading) {
    return <div className="loading">Loading Pokemon...</div>;
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1> Pokemon Memory Game</h1>
        <p>Don't click the same Pokemon twice!</p>
      </header>

      <ScoreBoard score={score} bestScore={bestScore} />

      <CardGrid cards={cards} onCardClick={handleCardClick} />
    </div>
  );
}

export default App;