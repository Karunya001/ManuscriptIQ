import React, { useState } from "react";
import { Upload, FileText, Wand2, Download } from "lucide-react";

export default function ManuscriptIQDemo() {
  const [file, setFile] = useState(null);
  const [template, setTemplate] = useState("IEEE Conference");
  const [status, setStatus] = useState("idle");

  const handleGenerate = () => {
    if (!file) return alert("Please upload a DOCX manuscript");
    setStatus("processing");
    setTimeout(() => setStatus("done"), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">ManuscriptIQ</h1>
        <p className="text-slate-300 mb-8">
          AI-Driven DOCX to Publication-Ready Manuscript Automation
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="bg-slate-700/50 rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Upload size={20} /> Upload Manuscript
            </h2>

            <input
              type="file"
              accept=".docx"
              className="mb-4 block w-full text-sm"
              onChange={(e) => setFile(e.target.files[0])}
            />

            <label className="block mb-2">Select Template</label>
            <select
              className="w-full p-2 rounded bg-slate-800 border border-slate-600"
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
            >
              <option>IEEE Conference</option>
              <option>Springer LNCS</option>
              <option>Elsevier Journal</option>
              <option>APA Style</option>
            </select>

            <button
              onClick={handleGenerate}
              className="mt-6 w-full bg-indigo-600 hover:bg-indigo-500 py-2 rounded-lg font-semibold flex items-center justify-center gap-2"
            >
              <Wand2 size={18} /> Generate Publication-Ready Manuscript
            </button>
          </div>

          {/* Output Section */}
          <div className="bg-slate-700/50 rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <FileText size={20} /> Processing Status
            </h2>

            {status === "idle" && (
              <p className="text-slate-300">Awaiting manuscript upload...</p>
            )}

            {status === "processing" && (
              <div className="space-y-3">
                <p>Analyzing document structure...</p>
                <p>Detecting sections using NLP...</p>
                <p>Applying {template} formatting rules...</p>
              </div>
            )}

            {status === "done" && (
              <div className="space-y-4">
                <p className="text-green-400 font-semibold">
                  Manuscript formatted successfully!
                </p>
                <ul className="text-sm list-disc ml-5 text-slate-200">
                  <li>Title, Abstract, Headings standardized</li>
                  <li>Figures & tables auto-aligned</li>
                  <li>References formatted</li>
                  <li>Margins & pagination applied</li>
                </ul>

                <button className="mt-4 bg-green-600 hover:bg-green-500 py-2 px-4 rounded-lg flex items-center gap-2">
                  <Download size={18} /> Download Formatted DOCX
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-slate-400 text-sm">
          Hackathon Demo • AI + Rule-Based Publishing Automation
        </div>
      </div>
    </div>
  );
}
