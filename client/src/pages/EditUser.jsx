import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate, useParams } from "react-router-dom";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullname: "",
    email: "",
    gender: "",
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await API.get(`/users/${id}`);
        setForm(res.data.data);
      } catch (error) {
        console.error(error);
        alert("Error loading user");
      }
    };

    fetchUser();
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/users/${id}`, form);
      alert("User updated successfully!");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Error updating user");
    }
  };

  return (
    <div className="page-wrap form-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Workspace / Users</p>
          <h1>Edit user</h1>
        </div>
        <button type="button" className="secondary-action" onClick={() => navigate("/")}>Cancel</button>
      </header>

      <section className="form-card">
        <div className="form-heading">
          <span className="form-icon">E</span>
          <div>
            <h2>User information</h2>
            <p>Update this user's profile details.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="user-form">
          <label>
            <span>Full name</span>
            <input type="text" name="fullname" value={form.fullname} onChange={handleChange} required />
          </label>
          <label>
            <span>Email address</span>
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            <span>Gender</span>
            <select name="gender" value={form.gender} onChange={handleChange} required>
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </label>
          <div className="form-actions">
            <button type="button" className="secondary-action" onClick={() => navigate("/")}>Cancel</button>
            <button type="submit" className="primary-action">Save changes</button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default EditUser;
