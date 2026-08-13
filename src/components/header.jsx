import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faUser } from "@fortawesome/free-regular-svg-icons"


const Header = () => {
    return(
        <header className="header">
        <div className="container">
           <h1>Tech@Paper</h1>
           <nav className="nav">
            <ul>
                {/* <li>
                    <a href="" className="nav-ul1">Home</a> 
                </li>
                <li>
                    <a href="" className="nav-ul1">Prev Tests</a>
                </li>
                <li>
                    <a href="" className="nav-ul1">Analytics</a>
                </li> */}
            </ul>
            <ul>
                {/* <li>
                    <a href="" className="nav-ul2">Get started</a>   
                </li> */}
                <li>
                    <a href="" className="nav-ul2"><FontAwesomeIcon icon={faUser}/> Profile</a>
                </li>
            </ul>
           </nav>
        </div>
        </header>
    )
}

export default Header