import "./heder.css"

function Header(){
    return(
        <div className="header-main">
            <div> <span className="sara-text" >Sara</span> <span className="dev-text">.dev</span> </div>

            <div className="btn-container">
                <button className="btn ">Home </button>
                <button className="btn ">About</button>
                <button className="btn ">Projects</button>
                <button className="btn ">Contact</button>
                <button className="btn btn-cv ">Download CV </button>
            </div>
        </div>
    )
}



export default Header;