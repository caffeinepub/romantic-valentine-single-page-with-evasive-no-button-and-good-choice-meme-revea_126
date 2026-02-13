import { useState, useRef, useEffect } from 'react';
import { Heart } from 'lucide-react';

export default function App() {
  const [answered, setAnswered] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize No button position to center-right
  useEffect(() => {
    if (noButtonRef.current && containerRef.current) {
      const container = containerRef.current.getBoundingClientRect();
      const button = noButtonRef.current.getBoundingClientRect();
      setNoButtonPosition({
        x: container.width / 2 + 80,
        y: container.height / 2 - button.height / 2
      });
    }
  }, []);

  const moveNoButton = () => {
    if (!containerRef.current || !noButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();

    // Calculate safe boundaries (keep button fully visible)
    const maxX = container.width - button.width - 20;
    const maxY = container.height - button.height - 20;
    const minX = 20;
    const minY = 20;

    // Generate random position within safe boundaries
    const newX = Math.random() * (maxX - minX) + minX;
    const newY = Math.random() * (maxY - minY) + minY;

    setNoButtonPosition({ x: newX, y: newY });
  };

  const handleYesClick = () => {
    setAnswered(true);
  };

  if (answered) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center max-w-2xl w-full animate-in fade-in duration-700">
          <div className="mb-8 flex justify-center gap-2">
            <Heart className="w-12 h-12 text-romantic-primary fill-romantic-primary animate-pulse" />
            <Heart className="w-12 h-12 text-romantic-secondary fill-romantic-secondary animate-pulse delay-100" />
            <Heart className="w-12 h-12 text-romantic-primary fill-romantic-primary animate-pulse delay-200" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-romantic-primary mb-8 font-display">
            Good choice
          </h1>
          
          <div className="rounded-3xl overflow-hidden shadow-romantic-xl border-4 border-romantic-primary/20 bg-white">
            <img
              src="/assets/generated/valentine-good-choice-meme.dim_1024x768.png"
              alt="Good choice celebration"
              className="w-full h-auto"
            />
          </div>

          <p className="mt-8 text-2xl text-romantic-text font-medium">
            I knew you'd say yes! 💕
          </p>
        </div>

        <footer className="fixed bottom-0 left-0 right-0 py-4 text-center text-sm text-romantic-muted">
          <p>
            © {new Date().getFullYear()} · Built with{' '}
            <Heart className="inline w-4 h-4 text-romantic-primary fill-romantic-primary" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'valentine-app'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-romantic-primary hover:text-romantic-secondary transition-colors font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
    >
      <div className="text-center max-w-2xl w-full z-10">
        <div className="mb-8 flex justify-center gap-3 animate-bounce-slow">
          <Heart className="w-16 h-16 text-romantic-primary fill-romantic-primary" />
          <Heart className="w-20 h-20 text-romantic-secondary fill-romantic-secondary" />
          <Heart className="w-16 h-16 text-romantic-primary fill-romantic-primary" />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-romantic-primary mb-6 font-display leading-tight">
          Will you be my Valentine?
        </h1>

        <p className="text-xl md:text-2xl text-romantic-text mb-12 font-medium">
          Choose wisely... 💖
        </p>

        <div className="relative h-32 md:h-40">
          {/* Yes Button - Static position */}
          <button
            onClick={handleYesClick}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -ml-32 md:-ml-40
                     bg-romantic-primary hover:bg-romantic-primary-dark text-white 
                     px-12 md:px-16 py-4 md:py-6 rounded-full text-2xl md:text-3xl font-bold
                     shadow-romantic-lg hover:shadow-romantic-xl hover:scale-105
                     transition-all duration-300 ease-out
                     border-4 border-white/50
                     active:scale-95"
          >
            Yes! 💕
          </button>

          {/* No Button - Dynamic position with evasive behavior */}
          <button
            ref={noButtonRef}
            onPointerEnter={moveNoButton}
            onPointerDown={moveNoButton}
            onClick={(e) => {
              e.preventDefault();
              moveNoButton();
            }}
            style={{
              position: 'absolute',
              left: `${noButtonPosition.x}px`,
              top: `${noButtonPosition.y}px`,
              transform: 'translate(0, 0)'
            }}
            className="bg-romantic-muted hover:bg-romantic-muted-dark text-romantic-text
                     px-12 md:px-16 py-4 md:py-6 rounded-full text-2xl md:text-3xl font-bold
                     shadow-romantic-md hover:shadow-romantic-lg
                     transition-all duration-200 ease-out
                     border-4 border-white/50
                     cursor-pointer touch-none"
          >
            No
          </button>
        </div>

        <p className="mt-16 text-sm text-romantic-muted italic">
          Hint: Try clicking "No" if you dare... 😏
        </p>
      </div>

      <footer className="fixed bottom-0 left-0 right-0 py-4 text-center text-sm text-romantic-muted z-20">
        <p>
          © {new Date().getFullYear()} · Built with{' '}
          <Heart className="inline w-4 h-4 text-romantic-primary fill-romantic-primary" /> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'valentine-app'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-romantic-primary hover:text-romantic-secondary transition-colors font-medium"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
