import axios from "axios";
import { useState } from "react";

export default function Signup() {
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    mobile: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "password") {
      setPasswordStrength({
        length: value.length >= 8,
        uppercase: /[A-Z]/.test(value),
        lowercase: /[a-z]/.test(value),
        number: /[0-9]/.test(value),
        special: /[!@#$%^&*(),.?":{}|<>]/.test(value),
      });
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!/^\d{10}$/.test(form.mobile)) {
      newErrors.mobile = "Mobile number must be 10 digits";
    }

    const p = passwordStrength;
    if (!(p.length && p.uppercase && p.lowercase && p.number && p.special)) {
      newErrors.password = "Password does not meet all conditions";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      // 👇 Use your actual backend URL here
      const res = await axios.post("http://localhost:5000/api/signup", form);
      console.log("Signup Success:", res.data);
      alert("Signup successful! Please verify your email.");
    } catch (err) {
      console.error("Signup Error:", err.response?.data || err.message);
      alert("Signup failed. Check console for details.");
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-center">Signup</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
        <input
          name="fullname"
          placeholder="Full Name"
          value={form.fullname}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <input
          name="mobile"
          type="tel"
          placeholder="Mobile No"
          value={form.mobile}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        {errors.mobile && <p className="text-red-500 text-sm">{errors.mobile}</p>}

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

        <div className="text-sm text-gray-600">
          <p>Password must contain:</p>
          <ul className="list-disc pl-5">
            <li className={passwordStrength.length ? "text-green-600" : "text-red-500"}>At least 8 characters</li>
            <li className={passwordStrength.uppercase ? "text-green-600" : "text-red-500"}>One uppercase letter</li>
            <li className={passwordStrength.lowercase ? "text-green-600" : "text-red-500"}>One lowercase letter</li>
            <li className={passwordStrength.number ? "text-green-600" : "text-red-500"}>One number</li>
            <li className={passwordStrength.special ? "text-green-600" : "text-red-500"}>One special character</li>
          </ul>
        </div>

        <button className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">
          Signup
        </button>
      </form>
    </div>
  );
}
