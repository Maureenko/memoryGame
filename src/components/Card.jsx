function Card({ card, onClick }) {
    return (
        <div className="card" onClick={onClick}>
            <img src={card.image} alt={card.name} />
            <p className="card-name">{card.name}</p>
        </div>
        );
}

export default Card;