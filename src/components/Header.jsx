
import 'bootstrap/dist/css/bootstrap.min.css'
import {NavLink} from "react-router-dom"

const Header = () => {

    return (
        <header className="bg-dark text-light" >
            <div className='container py-4'>
                <h1>My Vacation Stays Website</h1>
            </div>
            <ul className='nav container py-3'>
                <li className = "nav-item"><NavLink className = "nav-link" to = {"/"}>Overview</NavLink></li>
                <li className = "nav-item"><NavLink className = "nav-link" to = {"/about"}>Stays</NavLink></li>
                <li className = "nav-item"><NavLink className = "nav-link" to = {"/restaurants"}>About</NavLink></li>
            </ul>
        
        
        </header>
    )

}

export default Header