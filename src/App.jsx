import { useState } from "react";

function FloatingHearts() {
  const hearts = Array.from({ length: 15 });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {hearts.map((_, i) => {
        const size = Math.random() * 20 + 20; // 20–40px
        const left = Math.random() * 100;
        const duration = Math.random() * 5 + 5; // 5–10s
        const delay = Math.random() * 5;

        return (
          <span
            key={i}
            className="floating-heart absolute text-pink-500"
            style={{
              left: `${left}%`,
              fontSize: `${size}px`,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
              bottom: "-40px",
            }}
          >
            ❤️
          </span>
        );
      })}
    </div>
  );
}
function ConfettiBurst() {
  const pieces = Array.from({ length: 40 });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
      {pieces.map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 0.5;
        const duration = Math.random() * 2 + 2;
        const colors = ["#ec4899", "#f43f5e", "#facc15", "#22c55e", "#3b82f6"];

        return (
          <span
            key={i}
            className="confetti"
            style={{
              left: `${left}%`,
              backgroundColor: colors[i % colors.length],
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}

function App() {
  const [accepted, setAccepted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const [noBtnPos, setNoBtnPos] = useState({ left: "600px" });

  const moveNoButton = () => {
    const randomX = Math.floor(Math.random() * 600);
    const randomY = Math.floor(Math.random() * 150);

    setNoBtnPos({
      top: `${randomY}px`,
      left: `${randomX}px`,
    });
  };

  const handleYesClick = () => {
    setAccepted(true);
    setShowConfetti(true);

    setTimeout(() => {
      setShowConfetti(false);
    }, 3000);
  };

  return (
    <div className="bg-pink-300 min-h-screen flex items-center justify-center px-4">
      <FloatingHearts />
      <div
        className=" bg-white  rounded-2xl p-10 text-2xl shadow-xl border border-pink-200
transition hover:scale-[1.02]"
      >
        <div className="flex items-center justify-center">
          <div className="text-7xl mb-5">🥰❤️</div>
        </div>
        <h1 className="text-5xl  mb-4 font-semibold">
          Varsha will u be my valentine?
        </h1>
        <div className="p-7 flex justify-between items-center relative ">
          {showConfetti && <ConfettiBurst />}
          {!accepted ? (
            <>
              <button
                onClick={handleYesClick}
                className="bg-red-500 text-white px-6 py-3 rounded-full text-xl 
        hover:bg-red-600 hover:scale-105 transition duration-200
        focus:outline-none focus:ring-4 focus:ring-red-300"
              >
                Yes 💖
              </button>

              <button
                onMouseEnter={moveNoButton}
                style={noBtnPos}
                className="absolute bg-gray-200 text-gray-700 
        px-6 py-3 rounded-full text-xl transition"
              >
                No 😶
              </button>
            </>
          ) : (
            <div className="text-center animate-pulse ">
              <h2 className="text-4xl font-bold text-pink-600 mb-3">
                Yayyyy!! 💕🎉
              </h2>
              <p className="text-2xl text-gray-700">
                THANK YOU ❤️ || You just made my Valentine’s Day special 💌
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
