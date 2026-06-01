"use client";

import { useState } from "react";
import API from "../services/api";

interface Props {
  setResult: (data: string) => void;
}

export default function UploadBox({ setResult }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const uploadResume = async () => {
    if (!file) {
      alert("Please upload a PDF");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", file);

      const response = await API.post(
        "/review-resume",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult(response.data.review);

    } catch (error: any) {
      console.error(error);

      alert(
        "Backend connection failed. Check backend terminal."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-800 p-6 rounded-xl">
      <h2 className="text-2xl font-bold mb-4">
        Upload Resume
      </h2>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => {
          if (e.target.files?.[0]) {
            setFile(e.target.files[0]);
          }
        }}
      />

      <button
        onClick={uploadResume}
        className="bg-blue-500 px-6 py-2 rounded-lg ml-4"
      >
        {loading ? "Analyzing..." : "Review Resume"}
      </button>
    </div>
  );
}