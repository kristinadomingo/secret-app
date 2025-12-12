export default function PhotoAlbum({ photos, onHome, onPlaylist }) {
  return (
    <div
      className="min-h-screen w-full flex flex-col items-center p-8 justify-center bg-[radial-gradient(circle_at_center,_#b3d4ff,_#f8f8f8)]"
    >
      <h1 className="text-4xl font-bold text-white mb-8 drop-shadow-lg">
        💕our photo album 💕
      </h1>
      <div className="flex justify-between w-full max-w-4xl mb-6">
        <button
            onClick={onHome}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-300 to-blue-600 text-white shadow-lg font-semibold flex items-center justify-center"
        >
            📸
        </button>

        <button
            onClick={onPlaylist}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-300 to-blue-600 text-white shadow-lg font-semibold flex items-center justify-center"
        >
            🎵
        </button>
      </div>

    {/* PHOTO GRID */}
      <div className="grid grid-cols-4 gap-6 w-full max-w-5xl">
        {photos.map((photo, index) => (
          <div
            key={index}
            className="flex flex-col items-center"
          >
            <img
              src={photo.src}
              alt={`photo-${index}`}
              className="w-full aspect-square object-cover rounded-xl shadow-md"
            />
            <p className="text-white text-center mt-2 text-sm drop-shadow">
              {photo.caption}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
