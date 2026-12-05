import { Link } from 'react-router'

function NavBar() {
    return (
        <nav>
            <ul>
                <li>
                    <Link className="link" to="/">Home</Link>
                </li>
                <li>
                    <Link className="link" to="/browsemeals">Browse Meals</Link>
                </li>
                <li>
                    <Link className="link" to="/favorites">Favorites</Link>
                </li>
            </ul>
        </nav>
    )
}

export default NavBar;