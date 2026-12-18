import { NavLink } from "react-router-dom";

function Card({ src, title, description, link_to }) {
  return (
    <div className="card bg-base-100 image-full shadow-sm">
    <figure>
      <img
          src={src}
          alt={title} />
    </figure>
    <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>{description}</p>
      <div className="card-actions justify-end">
        <NavLink to={link_to} className="btn btn-primary">Take a look</NavLink>
      </div>
    </div>
    </div>
  )
}

export default Card;
