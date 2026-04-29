import { useState, useEffect } from 'react';
import './App.css';
import Scoreboard from './components/Scoreboard';
import CardGrid from './components/CardGrid';

function App() {
  const [cards, setCards] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [clickedCards, setClickedCards] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Pokemon data when component mounts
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

  // Shuffle array using Fisher-Yates algorithm
  const shuffleCards = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const handleCardClick = (id) => {
    // Check if card was already clicked
    if (clickedCards.includes(id)) {
      // Game over - reset
      setScore(0);
      setClickedCards([]);
    } else {
      // Card not clicked yet - update score
      const newScore = score + 1;
      setScore(newScore);
      setClickedCards([...clickedCards, id]);
      
      // Update best score if needed
      if (newScore > bestScore) {
        setBestScore(newScore);
      }
    }
    
    // Shuffle cards after every click
    setCards(shuffleCards(cards));
  };

  if (loading) {
    return <div className="loading">Loading Pokemon...</div>;
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Pokemon Memory Game</h1>
        <p>Don't click the same Pokemon twice!</p>
      </header>
      
      <Scoreboard score={score} bestScore={bestScore} />
      
      <CardGrid cards={cards} onCardClick={handleCardClick} />
    </div>
  );
}

export default App;