import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      {post.image && (
        <img
          src={`http://localhost:5000/uploads/${post.image}`}
          alt={post.title}
          className="rounded-md mb-3 w-full h-48 object-cover"
        />
      )}
      <h2 className="text-xl font-bold mb-2">{post.title}</h2>
      <p className="text-gray-600 text-sm mb-2">
        by {post.author?.username || "Anonymous"}
      </p>
      <Link
        to={`/posts/${post._id}`}
        className="text-blue-600 hover:underline"
      >
        Read More →
      </Link>
    </div>
  );
}
