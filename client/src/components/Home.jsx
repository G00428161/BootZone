import { Link } from 'react-router-dom';

function Home() {
    return (
        <section className="hero-section">
            <div className="hero-content">
                <span className="hero-tag">BUILT FOR THE GAME</span>

                <h1>Find Your Perfect Football Boots.</h1>

                <p>
                    Discover football boots for every player,
                    every surface and every style of play.
                </p>

                <Link to="/boots" className="hero-button">
                    Explore Boots
                </Link>
            </div>
        </section>
    );
}

export default Home;