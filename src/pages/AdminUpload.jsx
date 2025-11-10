import React, { useEffect, useState } from "react";

export default function AdminUpload() {
  const [files, setFiles] = useState([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [folderName, setFolderName] = useState("");
  const [newFolder, setNewFolder] = useState("");
  const [media, setMedia] = useState([]);
  const [folders, setFolders] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});
  const [previewURLs, setPreviewURLs] = useState([]);

  const token = localStorage.getItem("token");

  // ✅ Fetch all media
  const fetchMedia = async () => {
    try {
        const res = await fetch("https://mansi-films-backend.onrender.com/api/media");

      const data = await res.json();
      setMedia(data);
      const uniqueFolders = [...new Set(data.map((m) => m.folder))].filter(Boolean);
      setFolders(uniqueFolders);
    } catch (err) {
      console.error("⚠️ Error fetching media:", err);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  // ✅ File selection + preview generation
  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
    const previews = selectedFiles.map((file) => URL.createObjectURL(file));
    setPreviewURLs(previews);
  };

  // ✅ Upload media
  const handleUpload = async (e) => {
    e.preventDefault();
    const album = newFolder.trim() || folderName.trim();
    if (!album || files.length === 0 || !title) {
      alert("Please fill all fields, select/create a folder, and choose files.");
      return;
    }
  
    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", category);
    formData.append("folderName", album.replace(/\s+/g, " ")); // ✅ move before files
    files.forEach((file) => formData.append("files", file));
    
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "https://mansi-films-backend.onrender.com/api/media/upload");

    xhr.setRequestHeader("Authorization", `Bearer ${token}`);
  
    xhr.onload = () => {
        const response = JSON.parse(xhr.responseText);
        if (response.success) {
          alert(`✅ ${response.message}`);
          setFiles([]);
          setPreviewURLs([]);
          setNewFolder("");
          setFolderName("");
          setTitle("");
          setCategory("");
          setUploadProgress({});
          fetchMedia(); // ✅ Refresh folders + media
        } else {
          alert("❌ " + response.message);
        }
      };
      

    xhr.onerror = () => alert("⚠️ Upload failed, server error.");
    xhr.send(formData);
  };

  // ✅ Delete media
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this file?")) return;
    try {
        const res = await fetch(`https://mansi-films-backend.onrender.com/api/media/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` },
          });
          
      const data = await res.json();
      if (data.success) {
        alert("🗑 File deleted successfully!");
        fetchMedia();
      } else {
        alert("❌ " + data.message);
      }
    } catch {
      alert("⚠️ Error deleting file.");
    }
  };

  return (
    <section className="bg-gradient-to-b from-black via-gray-900 to-black text-white py-20 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-8">📁 Admin Upload Panel</h2>

        {/* Upload Form */}
        <form onSubmit={handleUpload} className="grid grid-cols-1 gap-4 mb-12 text-left">
          <input
            type="text"
            placeholder="Media Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="px-4 py-3 rounded-md bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
          />

          <input
            type="text"
            placeholder="Category (e.g. Wedding, Pre-Wedding)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-3 rounded-md bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
          />

          {/* Folder Selection / Creation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select
              value={folderName}
              onChange={(e) => setFolderName(e.target.value)}
              className="px-4 py-3 rounded-md bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-purple-500"
            >
              <option value="">Select Existing Album</option>
              {folders.map((folder, i) => (
                <option key={i} value={folder}>
                  {folder}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Or Create New Album (e.g. Wedding)"
              value={newFolder}
              onChange={(e) => setNewFolder(e.target.value)}
              className="px-4 py-3 rounded-md bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          <input
            type="file"
            multiple
            accept="image/*,video/*"
            onChange={handleFileSelect}
            className="bg-gray-800 p-2 rounded-md"
          />

          {/* Previews */}
          {previewURLs.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-4">
              {previewURLs.map((src, i) => (
                <div key={i} className="relative group">
                  {files[i].type.startsWith("video") ? (
                    <video
                      src={src}
                      className="w-full h-32 object-cover rounded-md border border-gray-700"
                      muted
                      autoPlay
                      loop
                    />
                  ) : (
                    <img
                      src={src}
                      alt="preview"
                      className="w-full h-32 object-cover rounded-md border border-gray-700"
                    />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Upload Progress */}
          {uploadProgress.total && (
            <div className="w-full bg-gray-700 h-2 rounded mt-4">
              <div
                className="bg-purple-600 h-2 rounded"
                style={{ width: `${uploadProgress.total}%` }}
              ></div>
            </div>
          )}

          <button
            type="submit"
            className="py-3 mt-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-md transition-all duration-300"
          >
            Upload {files.length > 0 ? `(${files.length} files)` : ""}
          </button>
        </form>

        {/* Media grouped by folder */}
        {folders.map((folder) => (
          <div key={folder} className="mb-10">
            <h3 className="text-2xl font-semibold mb-4 text-purple-400 border-b border-gray-700 pb-2">
              📂 {folder}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {media
                .filter((m) => m.folder === folder)
                .map((item) => (
                  <div
                    key={item.id}
                    className="bg-gray-800/60 rounded-xl overflow-hidden shadow-lg hover:shadow-purple-500/20 transition-all"
                  >
                    {item.type === "photo" ? (
                      <img
                      src={`https://mansi-films-backend.onrender.com${item.filePath}`}

                        alt={item.title}
                        className="w-full h-48 object-cover"
                      />
                    ) : (
                      <video
                      src={`https://mansi-films-backend.onrender.com${item.filePath}`}

                        controls
                        className="w-full h-48 object-cover"
                      />
                    )}
                    <div className="p-3">
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="text-sm text-gray-400">{item.category}</p>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="mt-2 px-4 py-1 bg-red-600 hover:bg-red-700 text-white rounded-md text-sm"
                      >
                        🗑 Delete
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
