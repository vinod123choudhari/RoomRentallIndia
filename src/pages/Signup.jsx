import { useState } from "react";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", mobile: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(JSON.stringify(form));
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Signup</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
        <input name="name" placeholder="Full Name" onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="mobile" placeholder="Mobile No" onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full p-2 border rounded" />
        <button className="w-full bg-green-600 text-white p-2 rounded">Signup</button>
      </form>
    </div>
  );
}
