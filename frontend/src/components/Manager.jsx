import React, { useEffect, useRef, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const API_URL = 'http://localhost:3000';

const Manager = () => {
  const [form, setForm] = useState({ site: '', username: '', password: '' });
  const [passwordArray, setPasswordArray] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const passwordRef = useRef();

  // Fetch all saved passwords on mount
  useEffect(() => {
    fetchPasswords();
  }, []);

  const fetchPasswords = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setPasswordArray(data);
    } catch (err) {
      toast.error('Could not fetch saved passwords. Is the backend running?');
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const savePassword = async () => {
    if (form.site.length < 3 || form.username.length < 3 || form.password.length < 4) {
      toast.error('Please fill all fields with valid values.');
      return;
    }

    const newEntry = { ...form, id: uuidv4() };

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEntry),
      });
      if (res.ok) {
        setPasswordArray([...passwordArray, newEntry]);
        setForm({ site: '', username: '', password: '' });
        toast.success('Password saved!');
      }
    } catch (err) {
      toast.error('Failed to save password.');
    }
  };

  const deletePassword = async (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this entry?');
    if (!confirmed) return;

    try {
      await fetch(API_URL, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      setPasswordArray(passwordArray.filter((item) => item.id !== id));
      toast.success('Password deleted.');
    } catch (err) {
      toast.error('Failed to delete password.');
    }
  };

  const editPassword = (id) => {
    const itemToEdit = passwordArray.find((item) => item.id === id);
    setForm(itemToEdit);
    setPasswordArray(passwordArray.filter((item) => item.id !== id));
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <ToastContainer position="top-right" autoClose={2000} />

      <h1 className="text-3xl font-bold text-center mb-1">
        <span className="text-green-500">&lt;</span>
        Pass<span className="text-green-500">OP</span>
        <span className="text-green-500">/&gt;</span>
      </h1>
      <p className="text-center text-slate-500 mb-6">Your own personal password manager</p>

      {/* Form */}
      <div className="flex flex-col gap-4 bg-white p-6 rounded-lg shadow">
        <input
          name="site"
          value={form.site}
          onChange={handleChange}
          placeholder="Website URL"
          className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <div className="flex gap-4">
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Username / Email"
            className="flex-1 border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <div className="relative flex-1">
            <input
              ref={passwordRef}
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-2 top-2 text-xs text-slate-500 hover:text-slate-800"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>
        <button
          onClick={savePassword}
          className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded transition self-center px-8"
        >
          Save Password
        </button>
      </div>

      {/* Saved passwords table */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-3">Your Passwords</h2>
        {passwordArray.length === 0 ? (
          <p className="text-slate-400">No passwords saved yet.</p>
        ) : (
          <div className="overflow-x-auto rounded-lg shadow">
            <table className="w-full text-left bg-white">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-3">Site</th>
                  <th className="p-3">Username</th>
                  <th className="p-3">Password</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {passwordArray.map((item) => (
                  <tr key={item.id} className="border-t border-slate-200">
                    <td className="p-3">
                      <a
                        href={item.site}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        {item.site}
                      </a>
                    </td>
                    <td className="p-3 flex items-center gap-2">
                      {item.username}
                      <button onClick={() => copyToClipboard(item.username)} className="text-xs text-slate-400 hover:text-slate-700">
                        copy
                      </button>
                    </td>
                    <td className="p-3 flex items-center gap-2">
                      {'*'.repeat(item.password.length)}
                      <button onClick={() => copyToClipboard(item.password)} className="text-xs text-slate-400 hover:text-slate-700">
                        copy
                      </button>
                    </td>
                    <td className="p-3 flex gap-3">
                      <button onClick={() => editPassword(item.id)} className="text-sm text-blue-600 hover:underline">
                        Edit
                      </button>
                      <button onClick={() => deletePassword(item.id)} className="text-sm text-red-600 hover:underline">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Manager;
