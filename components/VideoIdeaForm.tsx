"use client";

import React, { useState } from "react";
import { VideoIdea, ThumbnailSuggestion } from "@/types";

interface VideoIdeaFormProps {
  onGenerate: (videoIdea: VideoIdea) => void;
}

export const VideoIdeaForm: React.FC<VideoIdeaFormProps> = ({ onGenerate }) => {
  const [overview, setOverview] = useState("");
  const [proof, setProof] = useState<string[]>([""]);
  const [titles, setTitles] = useState<string[]>([""]);
  const [thumbnails, setThumbnails] = useState<ThumbnailSuggestion[]>([]);
  const [hook, setHook] = useState("");
  const [value, setValue] = useState("");
  const [cta, setCta] = useState("");

  const addProof = () => setProof([...proof, ""]);
  const updateProof = (index: number, value: string) => {
    const newProof = [...proof];
    newProof[index] = value;
    setProof(newProof);
  };
  const removeProof = (index: number) => {
    setProof(proof.filter((_, i) => i !== index));
  };

  const addTitle = () => setTitles([...titles, ""]);
  const updateTitle = (index: number, value: string) => {
    const newTitles = [...titles];
    newTitles[index] = value;
    setTitles(newTitles);
  };
  const removeTitle = (index: number) => {
    setTitles(titles.filter((_, i) => i !== index));
  };

  const addThumbnailText = () => {
    setThumbnails([...thumbnails, { type: "text", content: "" }]);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setThumbnails([...thumbnails, { type: "image", content: base64 }]);
      };
      reader.readAsDataURL(file);
    }
  };

  const updateThumbnail = (index: number, content: string) => {
    const newThumbnails = [...thumbnails];
    newThumbnails[index].content = content;
    setThumbnails(newThumbnails);
  };

  const updateThumbnailDescription = (index: number, description: string) => {
    const newThumbnails = [...thumbnails];
    newThumbnails[index].description = description;
    setThumbnails(newThumbnails);
  };

  const removeThumbnail = (index: number) => {
    setThumbnails(thumbnails.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const videoIdea: VideoIdea = {
      overview,
      proof: proof.filter((p) => p.trim() !== ""),
      titles: titles.filter((t) => t.trim() !== ""),
      thumbnailSuggestions: thumbnails,
      videoStructure: {
        hook,
        value,
        cta,
      },
    };

    onGenerate(videoIdea);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Overview */}
      <div>
        <label className="block text-sm font-semibold text-brand-green mb-2">
          Overview *
        </label>
        <p className="text-xs text-gray-600 mb-2">
          Why is this video idea good?
        </p>
        <textarea
          value={overview}
          onChange={(e) => setOverview(e.target.value)}
          required
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-green focus:border-transparent resize-none"
          placeholder="Explain why this video idea will work..."
        />
      </div>

      {/* Proof/References */}
      <div>
        <label className="block text-sm font-semibold text-brand-green mb-2">
          Proof & References
        </label>
        <p className="text-xs text-gray-600 mb-2">
          References from other YouTube videos or sources
        </p>
        {proof.map((item, index) => (
          <div key={index} className="flex gap-2 mb-2">
            <input
              type="text"
              value={item}
              onChange={(e) => updateProof(index, e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-green focus:border-transparent"
              placeholder="YouTube URL or reference..."
            />
            {proof.length > 1 && (
              <button
                type="button"
                onClick={() => removeProof(index)}
                className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
              >
                Remove
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={addProof}
          className="mt-2 px-4 py-2 bg-brand-green text-white rounded-lg hover:opacity-90"
        >
          + Add Reference
        </button>
      </div>

      {/* Video Titles */}
      <div>
        <label className="block text-sm font-semibold text-brand-green mb-2">
          Video Title Variations *
        </label>
        <p className="text-xs text-gray-600 mb-2">
          Multiple title options for the video
        </p>
        {titles.map((title, index) => (
          <div key={index} className="flex gap-2 mb-2">
            <input
              type="text"
              value={title}
              onChange={(e) => updateTitle(index, e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-green focus:border-transparent"
              placeholder="Title variation..."
              required={index === 0}
            />
            {titles.length > 1 && (
              <button
                type="button"
                onClick={() => removeTitle(index)}
                className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
              >
                Remove
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={addTitle}
          className="mt-2 px-4 py-2 bg-brand-green text-white rounded-lg hover:opacity-90"
        >
          + Add Title Variation
        </button>
      </div>

      {/* Thumbnail Suggestions */}
      <div>
        <label className="block text-sm font-semibold text-brand-green mb-2">
          Thumbnail Suggestions
        </label>
        <p className="text-xs text-gray-600 mb-2">
          Upload screenshots or add text descriptions
        </p>

        {thumbnails.map((thumbnail, index) => (
          <div key={index} className="mb-4 p-4 bg-gray-50 rounded-lg">
            {thumbnail.type === "image" ? (
              <div>
                <img
                  src={thumbnail.content}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full max-h-48 object-contain mb-2 rounded"
                />
                <input
                  type="text"
                  value={thumbnail.description || ""}
                  onChange={(e) => updateThumbnailDescription(index, e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-green focus:border-transparent mb-2"
                  placeholder="Optional description..."
                />
              </div>
            ) : (
              <textarea
                value={thumbnail.content}
                onChange={(e) => updateThumbnail(index, e.target.value)}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-green focus:border-transparent mb-2 resize-none"
                placeholder="Describe the thumbnail idea..."
              />
            )}
            <button
              type="button"
              onClick={() => removeThumbnail(index)}
              className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
            >
              Remove
            </button>
          </div>
        ))}

        <div className="flex gap-2">
          <label className="px-4 py-2 bg-brand-brown text-white rounded-lg hover:opacity-90 cursor-pointer">
            + Upload Image
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
          <button
            type="button"
            onClick={addThumbnailText}
            className="px-4 py-2 bg-brand-brown text-white rounded-lg hover:opacity-90"
          >
            + Add Text Description
          </button>
        </div>
      </div>

      {/* Video Structure */}
      <div className="border-t-2 border-brand-green pt-6">
        <h3 className="text-lg font-bold text-brand-green mb-4">
          Video Structure
        </h3>

        {/* Hook */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-brand-brown mb-2">
            Hook (Opening) *
          </label>
          <p className="text-xs text-gray-600 mb-2">
            Ideas or sentences for the beginning of the video
          </p>
          <textarea
            value={hook}
            onChange={(e) => setHook(e.target.value)}
            required
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-brown focus:border-transparent resize-none"
            placeholder="How to grab attention in the first few seconds..."
          />
        </div>

        {/* Value */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-brand-brown mb-2">
            Value (Main Content) *
          </label>
          <p className="text-xs text-gray-600 mb-2">
            Notes on structure and what to talk about
          </p>
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            required
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-brown focus:border-transparent resize-none"
            placeholder="Main educational content, structure suggestions..."
          />
        </div>

        {/* CTA */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-brand-brown mb-2">
            CTA (Call to Action) *
          </label>
          <p className="text-xs text-gray-600 mb-2">
            Script or notes for the end of the video
          </p>
          <textarea
            value={cta}
            onChange={(e) => setCta(e.target.value)}
            required
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-brown focus:border-transparent resize-none"
            placeholder="How to end the video and what action to encourage..."
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end pt-6 border-t">
        <button
          type="submit"
          className="px-8 py-3 bg-brand-green text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
        >
          Generate PDF
        </button>
      </div>
    </form>
  );
};
