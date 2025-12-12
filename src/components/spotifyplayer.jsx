export default function SpotifyPlayer() {
    return (
        <div className="fixed bottom-4 left-4 z-50 overflow-hidden rounded-xl shadow-lg">
        <div className="relative">
          {/* mask */}
          <div className="absolute right-0 bottom-0 h-full w-16 bg-pink-50 z-10" />
      
          <iframe
            src="https://open.spotify.com/embed/playlist/3y0hQ7Qa8FfbGUFTD9VgmM?si=57860aed60fa4787&pt=486ad015c4d0ad3e94853e1a270df717?utm_source=generator"
            width="300"
            height="80"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="relative"
          />
        </div>
      </div>
    );
  }
  