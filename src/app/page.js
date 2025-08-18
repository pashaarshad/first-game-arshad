"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [keys, setKeys] = useState({});

  // Handle keydown and keyup events ok
  useEffect(() => {
    const handleKeyDown = (e) => {
      setKeys(prev => ({ ...prev, [e.key]: true }));
    };

    const handleKeyUp = (e) => {
      setKeys(prev => ({ ...prev, [e.key]: false }));
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Move character based on pressed keys
  useEffect(() => {
    const moveSpeed = 2.5; // Smooth movement speed
    const interval = setInterval(() => {
      setPosition(prev => {
        let newX = prev.x;
        let newY = prev.y;

        // Arrow key movement with proper boundaries
        if (keys['ArrowLeft']) {
          newX = Math.max(5, prev.x - moveSpeed); // Left boundary
        }
        if (keys['ArrowRight']) {
          newX = Math.min(95, prev.x + moveSpeed); // Right boundary
        }
        if (keys['ArrowUp']) {
          newY = Math.max(5, prev.y - moveSpeed); // Top boundary
        }
        if (keys['ArrowDown']) {
          newY = Math.min(95, prev.y + moveSpeed); // Bottom boundary
        }

        return { x: newX, y: newY };
      });
    }, 16); // ~60 FPS for smooth movement

    return () => clearInterval(interval);
  }, [keys]);

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/box.avif')`
        }}
      />
      
      {/* Game container */}
      <div className="relative w-full h-full">
        {/* Character */}
        <div 
          className="absolute transition-all duration-100 ease-out"
          style={{
            left: `${position.x}%`,
            top: `${position.y}%`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <Image
            src="/man.png"
            alt="Game Character"
            width={80}
            height={80}
            className="drop-shadow-lg"
            style={{
              imageRendering: 'pixelated',
            }}
            priority
          />
        </div>
      </div>

      {/* Controls instruction */}
      <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white p-4 rounded-lg">
        <h3 className="font-bold mb-2">Controls:</h3>
        <p>Use Arrow Keys to move the character</p>
      </div>
    </div>
  );
}
