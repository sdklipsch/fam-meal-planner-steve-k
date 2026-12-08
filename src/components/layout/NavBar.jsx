import { NavLink } from 'react-router'
import { House, Search, Heart, CalendarDays, ShoppingBasket, Info } from "lucide-react";


function NavBar() {
    return (
        <nav className="sidebar-nav">
            <NavLink to="/" className="sidebar-link">
                <House size={20} />
                <span>Home</span>
            </NavLink>

            <NavLink to="/browsemeals" className="sidebar-link">
                <Search size={20} />
                <span>Discover</span>
            </NavLink>

            <NavLink to="/favorites" className="sidebar-link">
                <Heart size={20} />
                <span>Favorites</span>
            </NavLink>

            <NavLink to="/weekly-plan" className="sidebar-link">
                <CalendarDays size={20} />
                <span>Weekly Planner</span>
            </NavLink>

            <NavLink to="/aboutpage" className="sidebar-link">
                <Info size={20} />
                <span>About</span>
            </NavLink>
        </nav>
    )
}

export default NavBar;