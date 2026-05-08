"use client";

import axios from "axios";
import API from "@/lib/api";

export default function UploadPage() {
  const handleUpload = async (e: any) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
     await API.post("/documents/upload", formData, {
       headers: {
         "Content-Type": "multipart/form-data",
       },
     });
      alert("Uploaded successfully!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Upload Document</h1>
      <input type="file" onChange={handleUpload} />
    </div>
  );
}