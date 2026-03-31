"use client";

import { useState } from "react";
import Image from "next/image";
import { videoContent } from "@/data/mockData";

const CATEGORIES = ["All", "Chest", "Back", "Legs", "Core", "Cardio", "Mobility", "Olympic"];

function getDifficultyClass(difficulty: "Beginner" | "Intermediate" | "Advanced") {
  switch (difficulty) {
    case "Beginner":
      return "badge-success";
    case "Intermediate":
      return "badge-warning";
    case "Advanced":
      return "badge-danger";
  }
}

function getCategoryClass(category: string) {
  const map: Record<string, string> = {
    Chest: "badge-danger",
    Back: "badge-info",
    Legs: "badge bg-purple-100 text-purple-800",
    Core: "badge bg-yellow-100 text-yellow-800",
    Cardio: "badge bg-orange-100 text-orange-800",
    Mobility: "badge-success",
    Olympic: "badge bg-pink-100 text-pink-800",
  };
  return map[category] ?? "badge-info";
}

export default function ContentPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? videoContent
      : videoContent.filter((v) => v.category === activeCategory);

  return (
    <div className="font-poppins space-y-6">
      {/* Page title */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-primary-900">
          Content &amp; <span className="gradient-text">Videos</span>
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          Expert-led tutorials and workout guides for your training.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
              activeCategory === cat
                ? "bg-gradient-primary text-white shadow-md"
                : "bg-white border border-gray-200 text-gray-600 hover:border-primary-400 hover:text-primary-600"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Video Grid */}
      {filtered.length === 0 ? (
        <div className="card text-center py-16">
          <p className="text-gray-500">No videos found for this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((video) => (
            <div
              key={video.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group"
            >
              {/* Thumbnail */}
              <div className="relative w-full aspect-video bg-gray-100 overflow-hidden">
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <svg
                      className="w-6 h-6 text-primary-600 ml-1"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <polygon points="5,3 19,12 5,21" />
                    </svg>
                  </div>
                </div>

                {/* Duration badge */}
                <div className="absolute bottom-2 right-2">
                  <span className="px-2 py-0.5 bg-black/70 text-white text-xs font-semibold rounded">
                    {video.duration}
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className={getCategoryClass(video.category)}>
                    {video.category}
                  </span>
                  <span className={getDifficultyClass(video.difficulty)}>
                    {video.difficulty}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-primary-900 mb-1.5 leading-snug">
                  {video.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                  {video.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
