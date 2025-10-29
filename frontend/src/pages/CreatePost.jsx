import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function CreatePost() {
  const [form, setForm] = useState({ title: "", content: "" });
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("title", form.title);
    data.append("content", form.content);
    if (file) data.append("image", file);

    await api.post("/posts", data);
    navigate("/");
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 shadow-md rounded-md">
      <h2 className="text-2xl font-bold mb-4 text-center">Create Post</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full border p-2"
          type="text"
          placeholder="Title"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          className="w-full border p-2"
          placeholder="Content"
          rows="5"
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        />
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button className="bg-green-600 text-white w-full p-2 rounded">
          Create Post
        </button>
      </form>
    </div>
  );
}
