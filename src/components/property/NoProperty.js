"use client";
import { useRouter } from "next/navigation";

export default function NoPropertiesFound() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {/* SVG Illustration */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-40 h-40 text-gray-400 mb-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 21h8m-4-4v4m-6-6V7a2 2 0 012-2h8a2 2 0 012 2v8m-5-7h.01M12 3c4.97 0 9 4.03 9 9 0 3.24-1.71 6.06-4.29 7.64a1 1 0 01-1.42-.36l-.6-1.07a1 1 0 01.27-1.32A6.97 6.97 0 0019 12a7 7 0 10-7 7h.01"
        />
      </svg>

      {/* Text */}
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">
        No Properties Found
      </h2>
      <p className="text-gray-500 max-w-md mb-6">
        We couldn’t find any properties matching your search. Try changing the
        filters or explore other categories.
      </p>

      {/* Button */}
      <button
        onClick={() => router.push("/")}
        className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg transition"
      >
        Back to Home
      </button>
    </div>
  );
}
