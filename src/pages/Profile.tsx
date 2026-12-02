import { useAuth } from "../context/AuthContext";

function Profile() {
    const { name, role } = useAuth();

    return (
        <div>
            <h1>My Profile</h1>
            <p>Name: {name}</p>
            <p>Role: {role}</p>
        </div>
    );
}

export default Profile;