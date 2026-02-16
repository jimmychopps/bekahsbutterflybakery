import { Link } from 'react-router-dom';
import './CakeCard.css';

export default function CakeCard({ name, description, price, image, linkTo }) {
  const content = (
    <div className="cake-card">
      <div className="cake-card-image">
        <img src={image} alt={name} />
      </div>
      <div className="cake-card-info">
        <h3>{name}</h3>
        <p>{description}</p>
        {price && <span className="cake-card-price">Starting at ${price}</span>}
      </div>
    </div>
  );

  if (linkTo) {
    return <Link to={linkTo} className="cake-card-link">{content}</Link>;
  }

  return content;
}
