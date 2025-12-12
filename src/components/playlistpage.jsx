export default function PlaylistPage({ onHome, onAlbum }) {
    return (
        <div
        className="min-h-screen w-full flex flex-col items-center p-8 justify-center bg-[radial-gradient(circle_at_center,_#b3d4ff,_#f8f8f8)]"
      >
        <h1 className="text-4xl font-bold text-pink-600">
          like the playlist?
        </h1>
        <p className="text-xl text-pink-500 text-center">
            <span><b>u can have it 💕</b><br/></span>
            <span>i love you so very much! its been so fun spending (over a) year with you </span><br/>
            <span>and i cant wait to make so much more memories with you♥️</span><br/>
            <span>through the whole time ive known you ive been putting together a little playlist of all the songs that remind me of you! </span><br/>
            <span>heheh i hope you enjoy it🤭</span>
        </p>
  
        <iframe
          src="https://open.spotify.com/embed/playlist/3y0hQ7Qa8FfbGUFTD9VgmM?si=57860aed60fa4787&pt=486ad015c4d0ad3e94853e1a270df717?utm_source=generator"
          width="400"
          height="480"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          title="Full Spotify Playlist"
          className="rounded-xl shadow-lg"
        />
  
        <div className="flex justify-between w-full max-w-4xl mb-6">
            <button
                onClick={onHome}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-300 to-blue-600 text-white shadow-lg font-semibold flex items-center justify-center"
            >
                📸
            </button>

            <button
                onClick={onAlbum}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-300 to-blue-600 text-white shadow-lg font-semibold flex items-center justify-center"
            >
                🎞️
            </button>
        </div>
      </div>
    );
  }
  