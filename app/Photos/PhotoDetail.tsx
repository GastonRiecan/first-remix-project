import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { fetchResponse } from "~/Utils/fecthResponse";

interface Photo {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

const PhotoDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`https://picsum.photos/id/${id}/info`)
      .then((response) => fetchResponse<Photo>(response)) 
      .then((data: Photo) => {
        setPhoto(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="text-center mt-8">Cargando...</div>;
  if (error) return <div className="text-center mt-8 text-red-500">Error: {error}</div>;
  if (!photo) return null;

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <Link to="/" className="text-blue-500 underline mb-4 inline-block">← Volver</Link>
      <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
        <img
          src={photo.download_url}
          alt={photo.author}
          className="w-80 h-80 object-cover rounded mb-4"
        />
        <h2 className="text-2xl font-bold mb-2">{photo.author}</h2>
        <p className="text-gray-700 mb-1">ID: {photo.id}</p>
        <p className="text-gray-700 mb-1">Dimensiones: {photo.width} x {photo.height}</p>
        <a href={photo.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
          Ver en Unsplash
        </a>
      </div>
    </div>
  );
};

export default PhotoDetail;