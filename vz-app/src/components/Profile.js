// src/components/Profile.js
import React, { useState, useContext, useEffect } from 'react';
import './Profile.css';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name ?? '',
        email: user.email ?? '',
        phone: user.phone ?? '',
      });
    }
  }, [user]);

  if (!user) {
    return (
      <div className="profile-wrap">
        <p>You are not logged in. <button onClick={()=> navigate('/login')} className="go-login">Login</button></p>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // ID field: adjust to user._id or user.id depending on backend
    const userId = user.id ?? user._id ?? user.userId;
    const token = localStorage.getItem('authToken');

    try {
      const res = await fetch(`/api/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const err = await res.json().catch(()=>({message: 'Update failed'}));
        throw new Error(err.message || 'Update failed');
      }

      const data = await res.json();
      // backend might return updated user in data.user or directly
      const updatedUser = data.user ?? data;
      setUser(updatedUser);
      setEditing(false);
      alert('Profile updated successfully');
    } catch (err) {
      console.error(err);
      alert('Could not update profile: ' + (err.message || 'unknown error'));
    }
  };

  return (
    <div className="profile-wrap">
      <h2>My Profile</h2>

      {!editing ? (
        <div className="profile-card">
          <div className="field"><label>Name</label><div>{user.name || '-'}</div></div>
          <div className="field"><label>Email</label><div>{user.email || '-'}</div></div>
          <div className="field"><label>Phone</label><div>{user.phone || '-'}</div></div>

          <div className="actions">
            <button className="btn" onClick={() => setEditing(true)}>Edit Profile</button>
          </div>
        </div>
      ) : (
        <form className="profile-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>

          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={handleChange} required />
          </label>

          <label>
            Phone
            <input name="phone" value={form.phone} onChange={handleChange} />
          </label>

          <div className="actions">
            <button type="submit" className="btn">Save</button>
            <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Profile;
