import logo from '../../assets/fammeal-logo.png';
import NavBar from './NavBar.jsx';

const Header = () => {
    return (
        <header className="sidebar">
            <div className="header-bar">
                <img src={logo} alt="Fam-meal Planner Logo"></img>
                <h1>Fam-Meal Planner</h1>
            </div>
            <NavBar />
        </header>
    )
}

export default Header;