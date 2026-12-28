import { useEffect, useState } from "react";
import API from "../services/api";
import { useParams, Link } from "react-router-dom";

function ViewUser() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

    useEffect(() => {
      const fetchUser = async () => {
        try {
          const res = await API.get(`/users/${id}`);
          setUser(res.data.data);
        } catch (error) {
          console.error(error);
          alert("Error loading user");
        }
      };

      fetchUser();
    }, [id]);

  if (!user) {
    return <div className="page-wrap"><div className="table-state">Loading user details...</div></div>;
  }

  return (
    <div className="page-wrap form-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Workspace / Users</p>
          <h1>User profile</h1>
        </div>
        <Link to="/" className="secondary-action">Back to users</Link>
      </header>

      <section className="profile-card">
        <div className="profile-banner">
          <span className="profile-avatar-large">{user.fullname?.charAt(0)?.toUpperCase()}</span>
          <div>
            <h2>{user.fullname}</h2>
            <span className="status-pill">Active user</span>
          </div>
        </div>
        <div className="profile-details">
          <div>
            <span>Email address</span>
            <strong>{user.email}</strong>
          </div>
          <div>
            <span>Gender</span>
            <strong>{user.gender || "Not set"}</strong>
          </div>
          <div>
            <span>User ID</span>
            <strong className="mono">{user._id}</strong>
          </div>
        </div>
        <div className="form-actions">
          <Link to="/" className="secondary-action">Close</Link>
          <Link to={`/edit/${user._id}`} className="primary-action">Edit user</Link>
        </div>
      </section>
    </div>
  );
}

export default ViewUser;
