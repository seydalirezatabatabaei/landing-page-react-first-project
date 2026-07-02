import "./card.css"

function Card({ project }) {
    return (
        <div className="card-container">
            <img className="img-container" src={project.image} alt={project.title} />
            <h2 className="title">{project.title}</h2>
            <p className="description">{project.description}</p>
            <div className="detail-container">
               
                {project.technologies.map((tech) => (
                    <span  className="detail">{tech}</span>
                ))}
            </div>
        </div>
    )
}

export default Card;


