import React, { useState } from "react";

export default function AdminPanel() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [form, setForm] = useState({ title: "", category: "" });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");

  // ✅ Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch("https://mansi-films-backend.onrender.com/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: e.target.username.value,
        password: e.target.password.value,
      }),
    });
    const data = await res.json();
    if (data.success) {
      localStorage.setItem("token", data.token);
      setToken(data.token);
    } else {
      alert("❌ Invalid credentials");
    }
  };

  // ✅ Handle Upload
  const handleUpload = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("category", form.category);
    formData.append("file", file);

    const res = await fetch("https://mansi-films-backend.onrender.com/api/media/upload", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    const data = await res.json();
    if (data.success) alert("✅ Uploaded successfully!");
    else alert("❌ Upload failed");
  };

  // ✅ If not logged in — show Login Form
  if (!token)
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-900 text-white">
        <h1 className="text-3xl mb-6 font-bold">Admin Login</h1>
        <form
          onSubmit={handleLogin}
          className="bg-gray-800 p-6 rounded-lg space-y-4 w-80"
        >
          <input
            name="username"
            placeholder="Username"
            required
            className="w-full p-2 rounded bg-gray-700"
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            className="w-full p-2 rounded bg-gray-700"
          />
          <button className="w-full py-2 bg-purple-600 rounded hover:bg-purple-700">
            Login
          </button>
        </form>
      </div>
    );

  // ✅ If logged in — show Upload Form
  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">
      <h1 className="text-3xl font-bold mb-6">📤 Upload Media</h1>

      <form onSubmit={handleUpload} className="space-y-4 max-w-md">
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          className="w-full p-2 rounded bg-gray-800"
        />
        <input
          name="category"
          placeholder="Category (e.g. wedding)"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          required
          className="w-full p-2 rounded bg-gray-800"
        />
        <input
          type="file"
          onChange={(e) => {
            setFile(e.target.files[0]);
            setPreview(URL.createObjectURL(e.target.files[0]));
          }}
          required
          className="w-full p-2 rounded bg-gray-800"
        />

        {preview &&
          (file.type.startsWith("image") ? (
            <img src={preview} alt="preview" className="w-full rounded mt-2" />
          ) : (
            <video
              src={preview}
              controls
              className="w-full rounded mt-2"
            ></video>
          ))}

        <button
          type="submit"
          className="w-full py-2 bg-purple-600 rounded hover:bg-purple-700"
        >
          Upload
        </button>
      </form>
    </div>
  );
}
