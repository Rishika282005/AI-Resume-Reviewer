"use client";

import { useState } from "react";

import UploadBox from "../components/UploadBox";
import ResultCard from "../components/ResultCard";
import ChatBox from "../components/ChatBox";

export default function Home() {
  const [result, setResult] = useState("");

  return (
    <main className="min-h-screen p-10 bg-slate-900">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-bold mb-10 text-center">
          AI Resume Reviewer
        </h1>

        <UploadBox setResult={setResult} />

        {result && (
          <ResultCard result={result} />
        )}

        <ChatBox />

      </div>
    </main>
  );
}