import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">BOOT<span>ZONE</span></div>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/boots">Football Boots</Link>
                <Link to="/add">Add Boot</Link>
            </div>
        </nav>
    );
}

export default Navbar;