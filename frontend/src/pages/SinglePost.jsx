import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

export default function SinglePost() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    api.get(`/posts/${id}`).then((res) => setPost(res.data));
  }, [id]);

  if (!post) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-6 rounded shadow">
      {post.image && (
        <img
          src={`http://localhost:5000/uploads/${post.image}`}
          alt={post.title}
          className="w-full h-64 object-cover rounded mb-4"
        />
      )}
      <h2 className="text-3xl font-bold mb-2">{post.title}</h2>
      <p className="text-gray-600 mb-4">by {post.author?.username}</p>
      <p>{post.content}</p>
    </div>
  );
}
