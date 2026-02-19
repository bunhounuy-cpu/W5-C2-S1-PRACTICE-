export default function Card({ card }) {
  return (
        <div className="card">
          <img src={card.image.src} alt={card.name} />
          <div className="title">
            <h4>{card.name}</h4>
            <p>{card.class}</p>
            <p>{card.hobbies}</p>
          </div>
    </div>
  );
}
