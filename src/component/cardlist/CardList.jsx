import Card from "../card/Card"
import './cardlist.css'

function CardList({ projects }) {
    return(
        <div className="main">
            <h1 className="myProject">My Projects </h1>
            <h2 className="built">Things I've Built</h2>
            <div className="card-container-each">
              
                {projects.map((project ) => (
                    <Card project={project} />
                ))}
            </div>
        </div>
    )
}

export default CardList;