"use client";

import React, { useState } from "react";
import { pdf } from "@react-pdf/renderer";
import { VideoIdeaForm } from "@/components/VideoIdeaForm";
import { PDFDocument } from "@/components/PDFDocument";
import { VideoIdea } from "@/types";

export default function Home() {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async (videoIdea: VideoIdea) => {
    setIsGenerating(true);

    try {
      // Generate PDF
      const doc = <PDFDocument videoIdea={videoIdea} />;
      const blob = await pdf(doc).toBlob();

      // Create download link
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;

      // Generate filename from first title or default
      const fileName = videoIdea.titles[0]
        ? `${videoIdea.titles[0].substring(0, 50).replace(/[^a-z0-9]/gi, "_")}.pdf`
        : "video_idea.pdf";

      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      // Show success message
      alert("PDF generated successfully!");
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Error generating PDF. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-brand-black text-white py-6 shadow-lg">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-3xl font-bold">Video Idea PDF Generator</h1>
          <p className="text-gray-300 mt-2">
            Create professional PDFs for your video ideas
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8">
          {isGenerating ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-brand-green border-t-transparent"></div>
              <p className="mt-4 text-gray-600">Generating your PDF...</p>
            </div>
          ) : (
            <VideoIdeaForm onGenerate={handleGenerate} />
          )}
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-brand-green mb-4">
            How to Use
          </h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-brand-brown font-bold mr-2">1.</span>
              Fill in the overview explaining why this video idea is good
            </li>
            <li className="flex items-start">
              <span className="text-brand-brown font-bold mr-2">2.</span>
              Add proof/references from other YouTube videos
            </li>
            <li className="flex items-start">
              <span className="text-brand-brown font-bold mr-2">3.</span>
              Create multiple title variations for testing
            </li>
            <li className="flex items-start">
              <span className="text-brand-brown font-bold mr-2">4.</span>
              Upload thumbnail screenshots or add text descriptions
            </li>
            <li className="flex items-start">
              <span className="text-brand-brown font-bold mr-2">5.</span>
              Structure your video with Hook, Value, and CTA sections
            </li>
            <li className="flex items-start">
              <span className="text-brand-brown font-bold mr-2">6.</span>
              Click &ldquo;Generate PDF&rdquo; to download your professional document
            </li>
          </ul>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-brand-black text-gray-400 py-6 mt-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm">
            Video Idea PDF Generator - Create one PDF per video idea
          </p>
        </div>
      </footer>
    </div>
  );
}
