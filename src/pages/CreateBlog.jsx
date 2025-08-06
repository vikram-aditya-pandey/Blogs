import React, { useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";

function CreateBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mode, setMode] = useState("nltk");
  const [result, setResult] = useState(null);
  const [canSave, setCanSave] = useState(false);

  const handleCheck = async () => {
    try {
      const res = await axios.post("http://localhost:8000/check_plagiarism/", {
        title,
        content,
        mode,
      });
      setResult(res.data);
      setCanSave(!res.data.is_plagiarized);
    } catch (err) {
      console.error("Plagiarism check failed:", err);
    }
  };

  const handleSave = async () => {
    const username = Cookies.get("username");

    if (!username) {
      alert("User not logged in.");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:8000/save_blog/",
        {
          title,
          content,
          author: username, 
        },
        {
          withCredentials: true, 
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      alert("Blog saved successfully!");
      setTitle("");
      setContent("");
      setResult(null);
      setCanSave(false);
    } catch (err) {
      console.error("Failed to save blog:", err.response || err);
      alert("Failed to save blog.");
    }
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Create Blog</h2>

      <input
        className="w-full border p-2 mb-2"
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="w-full border p-2 mb-2"
        rows="10"
        placeholder="Enter content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>

      <select
        className="border p-2 mb-2"
        value={mode}
        onChange={(e) => setMode(e.target.value)}
      >
        <option value="nltk">NLTK</option>
        <option value="serpapi">SERP API</option>
        <option value="llama">LLaMA</option>
      </select>

      <button
        onClick={handleCheck}
        className="bg-blue-500 text-white px-4 py-2 rounded ml-4"
      >
        Check Plagiarism
      </button>

      {result && (
        <div className="mt-4 p-4 border rounded">
          <p>
            <strong>Plagiarized:</strong> {result.is_plagiarized ? "Yes" : "No"}
          </p>
          <p>
            <strong>Similarity Score:</strong> {result.similarity}%
          </p>
          {result.sources && result.sources.length > 0 && (
            <div>
              <strong>Sources:</strong>
              <ul className="list-disc pl-5">
                {result.sources
                  .filter((src) => src !== null)
                  .map((src, idx) => (
                    <li key={idx}>
                      <a
                        href={src}
                        className="text-blue-600 underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {src}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {canSave && (
        <button
          onClick={handleSave}
          className="mt-4 bg-green-500 text-white px-4 py-2 rounded"
        >
          Save Blog
        </button>
      )}
    </div>
  );
}

export default CreateBlog;
