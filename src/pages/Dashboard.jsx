import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/');
    }
  }, [user, navigate]);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const response = await axios.get('http://localhost:8000/blogs/', {
          withCredentials: true, 
        });
        const allBlogs = response.data || [];

        const blogsWithIds = allBlogs.map((blog, index) => ({
          ...blog,
          id: index, 
          createdAt: new Date().toLocaleString(),
        }));

        setBlogs(blogsWithIds);
      } catch (error) {
        console.error('Failed to fetch blogs:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchBlogs();
    }
  }, [user]);

  const userEmail = user?.email;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Welcome, {userEmail}</h2>
        <button
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      <h3 className="text-xl font-semibold mb-4">Your Blog Posts</h3>

      {loading ? (
        <p className="text-gray-600">Loading blogs...</p>
      ) : blogs.length === 0 ? (
        <p className="text-gray-600">No blogs yet. Create one from the "Create Blog" tab.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs
            .filter((blog) => blog.author === userEmail)
            .map((blog) => (
              <Link to={`/blog/${blog.id}`} key={blog.id}>
                <div className="bg-white p-5 shadow-md rounded-lg border border-gray-200 hover:shadow-lg transition">
                  <h4 className="text-lg font-bold text-blue-700 mb-2">{blog.title}</h4>
                  <p className="text-sm text-gray-600 mb-3">by {blog.author}</p>
                  <p className="text-gray-800 line-clamp-4 mb-2">{blog.content}</p>
                  <p className="text-xs text-gray-400">{blog.createdAt}</p>
                </div>
              </Link>
            ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
