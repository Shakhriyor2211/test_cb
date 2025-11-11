"use client";

import axios from "axios";
import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const handleTTSSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    axios
      .post("/api/tts/generate", {
        text,
        format: "wav",
        token: "adfc77c2-ccfe-4a06-9183-bacd4d43515e",
      })
      .then(function (response) {
        console.log(response);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  const handleSTTSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return alert("Select a file first");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("token", "adfc77c2-ccfe-4a06-9183-bacd4d43515e");

    axios
      .post("/api/stt/generate/", formData)
      .then(function (response) {
        console.log(response);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  return (
    <div>
      <form onSubmit={handleTTSSubmit}>
        <textarea
          className="border"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text..."
          rows={5}
          cols={40}
        />
        <br />
        <button className="bg-blue-500 text-white rounded p-2" type="submit">
          Submit
        </button>
      </form>
      <form onSubmit={handleSTTSubmit}>
        <input
          type="file"
          accept="audio/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
        <button type="submit">Upload</button>
      </form>
    </div>
  );
}
