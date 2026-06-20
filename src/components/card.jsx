
const Card = (props) => {
  return (
      <div className="card">
        <div className="top">
          <img src={props.src} alt={props.id} />
          <h3>{props.name}</h3>
        </div>
        <div className="center">
          {props.det}
        </div>
        <div className="bottom">
          <button><i className="fas fa-eye"></i> View Property</button>
        </div>
      </div>
    )
}

export default Card
