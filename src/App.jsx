import { useState } from "react";
import PhotoBooth from "./components/photobooth";
import PhotoAlbum from "./components/photoalbum";
import SpotifyPlayer from "./components/spotifyplayer";
import PlaylistPage from "./components/playlistpage";

export default function App() {
  const [screen, setScreen] = useState("booth");
  const [pendingPhoto, setPendingPhoto] = useState(null);
  const [photos, setPhotos] = useState([
    { src: "/photos/holidays.JPG", caption: "heres to more holidays together 🎄" },
    { src: "/photos/littledances.JPG", caption: "little dances together 🕺" },
    { src: "/photos/ski.JPG", caption: "MORE SKIING TOGETHER ⛷️" },
   
    { src: "/photos/picnic.JPG", caption: "picnics!! 🧺" },
    { src: "/photos/festivals.JPG", caption: "love doing festivals with you 🎡" },
    { src: "/photos/cooking.JPG", caption: "NEED TO COOK MORE TOGETHER 👩‍🍳👨‍🍳" },
    { src: "/photos/halloween.JPG", caption: "to more dressing up together 🎃" },
    
    { src: "/photos/museums.JPG", caption: "more frolicking through museums with you 🎨" },
    { src: "/photos/walks.JPG", caption: "more late night walks together 🌃" },
    { src: "/photos/strong.JPG", caption: "ME BEING STRONG!!! 💪" },
    { src: "/photos/valentiesmeal.JPG", caption: "more yummy meals 😋" },
    
    { src: "/photos/sunsets.JPG", caption: "and sunset watching with you 🌅" },
    { src: "/photos/sweettreats.JPG", caption: "more yummy sweet treats pls 🍬" },
    { src: "/photos/raves.jpeg", caption: "MORE RAVES. (for u my abb) 🍵" },
    { src: "/photos/traveling.JPG", caption: "and to so much more exploring! 🌉" }
  ]);

  function handleCapture(photo) {
    setPendingPhoto(photo);
    setScreen("confirm");
  }

  function addToAlbum() {
    setPhotos([{ src: pendingPhoto, caption: "today💕" }, ...photos]);
    setPendingPhoto(null);
    setScreen("album");
  }

  return (
    <>
      {/* 🎵 Spotify lives here permanently */}
      <SpotifyPlayer />

      {screen === "booth" && (
        <PhotoBooth onCapture={handleCapture} />
      )}
      {screen === "playlist" && (
        <PlaylistPage 
          onAlbum={() => setScreen("album")}
          onHome={() => setScreen("booth")} />
      )}

      {screen === "confirm" && (
        <div className="min-h-screen flex flex-col items-center justify-center bg-pink-50 gap-6">
          <img
            src={pendingPhoto}
            alt="preview"
            className="w-80 h-80 object-cover rounded-xl shadow-lg"
          />
          <p className="text-2xl font-semibold text-pink-600">
            cute! i'm adding that to our album 💕
          </p>
          <button
            onClick={addToAlbum}
            className="px-6 py-3 bg-pink-500 text-white rounded-full text-lg"
          >
            add to album
          </button>
        </div>
      )}

      {screen === "album" && (
        <PhotoAlbum
          photos={photos}
          onHome={() => setScreen("booth")}
          onPlaylist={() => setScreen("playlist")}
        />
      )}
    </>
  );
}
