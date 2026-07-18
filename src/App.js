// src/App.js

import { useState } from "react";

import UploadScreen from "./components/UploadScreen";
import Dashboard from "./components/Dashboard";


const API_BASE = "";

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async (file) => {
    if (!file) return;

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        `${API_BASE}/upload_resume`,
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.detail || "Upload failed"
        );
      }

      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setData(null);
    setError("");
  };

  if (!data) {
    return (
      <UploadScreen
        loading={loading}
        error={error}
        onUpload={handleUpload}
      />
    );
  }

  return (
    <Dashboard
      data={data}
      onReset={handleReset}
    />
  );
}