import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => fetchUsers(search, page), 250);
    return () => clearTimeout(timeout);
  }, [search, page]);

  const fetchUsers = async (term = "", selectedPage = 1) => {
    setLoading(true);
    try {
      const res = await API.get("/users", {
        params: { search: term, page: selectedPage, limit: 8 },
      });
      setUsers(res.data.data);
      setTotalPages(res.data.totalPages || 1);
      setTotalUsers(res.data.totalUsers || 0);
    } catch (error) {
      console.error(error);
      setToast("Could not load users");
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    if (window.confirm("Delete this user?")) {
      try {
        await API.delete(`/users/${id}`);
        setToast("User deleted");
        fetchUsers(search, page);
      } catch (error) {
        setToast("Could not delete user");
      }
    }
  };

  return (
    <div className="page-wrap">
      {toast && (
        <div className="toast-message" role="status" onAnimationEnd={() => setToast("")}>
          {toast}
        </div>
      )}

      <header className="page-header">
        <div>
          <p className="eyebrow">Workspace / People</p>
          <h1>User management</h1>
        </div>
        <Link to="/add" className="primary-action">
          <span>+</span> Add new user
        </Link>
      </header>

      <section className="stats-grid" aria-label="User statistics">
        <article className="stat-card">
          <span className="stat-label">Total users</span>
          <strong>{totalUsers}</strong>
          <span className="stat-change">Active records</span>
        </article>
        <article className="stat-card accent">
          <span className="stat-label">Current page</span>
          <strong>{page}</strong>
          <span className="stat-change">of {totalPages} pages</span>
        </article>
      </section>

      <section className="content-card">
        <div className="table-toolbar">
          <div className="search-box">
            <span aria-hidden="true">S</span>
            <input
              type="search"
              placeholder="Search by name..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <a className="secondary-action" href={`${API.defaults.baseURL}/users/export`}>
            Export CSV
          </a>
        </div>

        <div className="table-scroll">
          <table className="user-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Gender</th>
                <th>Status</th>
                <th aria-label="Actions"></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5"><div className="table-state">Loading users...</div></td></tr>
              ) : users.length === 0 ? (
                <tr><td colSpan="5"><div className="table-state">No users found</div></td></tr>
              ) : users.map((user) => (
                <tr key={user._id}>
                  <td>
                    <div className="user-cell">
                      <span className="user-avatar">{user.fullname?.charAt(0)?.toUpperCase()}</span>
                      <strong>{user.fullname}</strong>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>{user.gender || "Not set"}</td>
                  <td><span className="status-pill">Active</span></td>
                  <td>
                    <div className="row-actions">
                      <Link to={`/view/${user._id}`} aria-label={`View ${user.fullname}`}>View</Link>
                      <Link to={`/edit/${user._id}`} aria-label={`Edit ${user.fullname}`}>Edit</Link>
                      <button onClick={() => deleteUser(user._id)} aria-label={`Delete ${user.fullname}`}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <footer className="table-footer">
          <span>Showing {users.length} of {totalUsers} users</span>
          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
            <span>{page} / {totalPages}</span>
            <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button>
          </div>
        </footer>
      </section>
    </div>
  );
}

export default UserList;
