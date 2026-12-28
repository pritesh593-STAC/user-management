import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function AddUser() {
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    gender: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/users", form);
      setForm({ fullname: "", email: "", gender: "" });
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Error adding user");
    }
  };

  return (
    <div className="page-wrap form-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Workspace / Users</p>
          <h1>Add a new user</h1>
        </div>
        <button type="button" className="secondary-action" onClick={() => navigate("/")}>Cancel</button>
      </header>

      <section className="form-card">
        <div className="form-heading">
          <span className="form-icon">+</span>
          <div>
            <h2>Personal information</h2>
            <p>Enter the details for the new workspace user.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="user-form">
          <label>
            <span>Full name</span>
            <input
              type="text"
              name="fullname"
              placeholder="e.g. Alex Morgan"
              value={form.fullname}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            <span>Email address</span>
            <input
              type="email"
              name="email"
              placeholder="alex@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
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
            <button type="submit" className="primary-action">Create user</button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default AddUser;
