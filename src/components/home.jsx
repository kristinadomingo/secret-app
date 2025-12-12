import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col gap-8 items-center justify-center bg-[radial-gradient(circle_at_center,_#b3d4ff,_#f8f8f8)]">
      
      <h1 className="text-4xl font-bold text-blue-600">Happy anniversary my love 💕</h1>

      <div className="flex gap-6">
        <Link
          to="/booth"
          className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white flex items-center justify-center text-lg shadow-lg"
        >
          Booth
        </Link>

        <Link
          to="/album"
          className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white flex items-center justify-center text-lg shadow-lg"
        >
          Album
        </Link>

        <Link
          to="/playlist"
          className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white flex items-center justify-center text-lg shadow-lg"
        >
          Music
        </Link>
      </div>
    </div>
  );
}
