import { Link } from "react-router-dom";
import IncrementDecrement from "./IncrementDecrement";

const Home = () => {
    return (
        <main className="page">
            <nav className="navigation" aria-label="Main navigation">
                <Link to="/about">About</Link>
            </nav>
            <IncrementDecrement />
        </main>
    );
};

export default Home;