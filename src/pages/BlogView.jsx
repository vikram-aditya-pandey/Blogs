import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function BlogView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [viewMode, setViewMode] = useState("rendered"); 

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/blogs/${id}`);
        setBlog(res.data);
      } catch (err) {
        console.error("Failed to fetch blog:", err);
        navigate("/dashboard");
      }
    };

    fetchBlog();
  }, [id, navigate]);

  if (!blog) return <p className="p-4">Loading blog...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded mt-6">
      <h1 className="text-3xl font-bold mb-2">{blog.title}</h1>
      <p className="text-sm text-gray-500 mb-4">By {blog.author}</p>

      <div className="mb-4">
        <button
          onClick={() => setViewMode("rendered")}
          className={`px-4 py-2 rounded-l ${
            viewMode === "rendered"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-800"
          }`}
        >
          Rendered View
        </button>
        <button
          onClick={() => setViewMode("html-source")} 
          className={`px-4 py-2 ${
            viewMode === "html-source"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-800"
          }`}
        >
          HTML Source View
        </button>
        <button
          onClick={() => setViewMode("plain-text")} 
          className={`px-4 py-2 rounded-r ${
            viewMode === "plain-text"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-800"
          }`}
        >
          Plain Text View
        </button>
      </div>

      {viewMode === "rendered" ? (
        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: blog.content_html || blog.content }}
        ></div>
      ) : viewMode === "html-source" ? (
        <pre className="whitespace-pre-wrap font-mono text-sm text-gray-800 bg-gray-50 p-4 rounded overflow-auto">
          {blog.content_html || blog.content}
        </pre>
      ) : ( 
        <pre className="whitespace-pre-wrap font-sans text-gray-800 bg-gray-50 p-4 rounded">
          {blog.content}
        </pre>
      )}
    </div>
  );
}

export default BlogView;