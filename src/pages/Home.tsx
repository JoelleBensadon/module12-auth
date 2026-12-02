import { Link } from "react-router-dom";

function Home() {
    return (
        <div>
            <h1>Welcome to the Student Portal</h1>
            <p>Please log in to access your account.</p>
            <Link to="/login">Login</Link>
        </div>
    );
}

export default Home;