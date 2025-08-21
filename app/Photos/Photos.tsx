import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import type { Photo } from "../Types/types";


const Photos = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://picsum.photos/v2/list?page=1&limit=10")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch posts");
        return response.json();
      })
      .then((data: Photo[]) => {
        setPhotos(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center mt-8">Cargando...</div>;
  if (error)
    return <div className="text-center mt-8 text-red-500">Error: {error}</div>;

  return (
    <div className="photos-container max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Photograps</h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {photos.map((photo) => (
          <Link key={photo.id} to={`/photos/${photo.id}`}>
            <li
              key={photo.id}
              className="bg-white rounded-lg shadow p-4 flex flex-col items-center"
            >
              <img
                src={photo.download_url}
                alt={photo.author}
                className="w-32 h-32 object-cover rounded mb-2"
              />
              <span className="text-sm text-gray-700 font-semibold">
                {photo.author}
              </span>
              <span className="text-xs text-gray-400">ID: {photo.id}</span>
            </li>
          </Link>
        ))}
      </ul>
    </div>
  );
};

export default Photos;
