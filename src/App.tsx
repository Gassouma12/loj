import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import './App.css';
import Room from './components/Room';
import MemoryCard from './components/MemoryCard';
import FloatingHearts from './components/FloatingHearts';
// import SparkleCursor from './components/SparkleCursor';
import SplashCursor from './components/SplashCursor';
import FinalReveal from './components/FinalReveal';
import { memories } from './data/memories';
import type { Memory } from './data/memories';

function App() {
  const [opened, setOpened] = useState<string[]>([]);
  const [activeMemory, setActiveMemory] = useState<Memory | null>(null);
  const [showFinalReveal, setShowFinalReveal] = useState(false);
  const totalMemories = memories.length;

  // Debug: Check if cursor.cur is being loaded and applied
  useEffect(() => {
    const testImg = new window.Image();
    testImg.onload = () => {
      console.log('Custom cursor.cur loaded successfully:', testImg.src);
    };
    testImg.onerror = () => {
      console.error('Custom cursor.cur failed to load:', testImg.src);
    };
    testImg.src = '/assets/cursor.cur';
    // Log computed cursor style
    setTimeout(() => {
      const htmlCursor = window.getComputedStyle(document.documentElement).cursor;
      const bodyCursor = window.getComputedStyle(document.body).cursor;
      console.log('Computed cursor for <html>:', htmlCursor);
      console.log('Computed cursor for <body>:', bodyCursor);
    }, 1000);
  }, []);

  // Handle object click
  const handleObjectClick = useCallback((memory: Memory) => {
    setActiveMemory(memory);

    // Add to opened list if not already included
    setOpened((prev) => {
      if (prev.includes(memory.id)) {
        return prev;
      }
      return [...prev, memory.id];
    });
  }, []);

  // Handle close memory card
  const handleCloseMemory = useCallback(() => {
    setActiveMemory(null);
    
    // Check if all memories discovered and trigger final reveal
    if (opened.length === totalMemories && !showFinalReveal) {
      setTimeout(() => {
        setShowFinalReveal(true);
      }, 300);
    }
  }, [opened.length, totalMemories, showFinalReveal]);

  // Check if all memories are discovered - removed auto trigger
  // Final reveal only happens when last card is closed

  return (
    <div className="app">
      <SplashCursor />
      {/* Floating hearts background */}
      <FloatingHearts />

      {/* App title */}
      <h1 className="app-title">Click the Moments</h1>

      {/* Memory counter */}
      <div className="memory-counter">
        Memories discovered: <span>{opened.length}</span> / {totalMemories}
      </div>

      {/* Main room with clickable objects */}
      <Room
        memories={memories}
        opened={opened}
        onObjectClick={handleObjectClick}
      />

      {/* Hint text */}
      {opened.length === 0 && (
        <p className="hint-text">✨ Click on the objects to discover our memories ✨</p>
      )}

      {/* Memory card modal */}
      <AnimatePresence>
        {activeMemory && !showFinalReveal && (
          <MemoryCard
            memory={activeMemory}
            onClose={handleCloseMemory}
          />
        )}
      </AnimatePresence>

      {/* Final reveal sequence */}
      <FinalReveal isVisible={showFinalReveal} />
    </div>
  );
}

export default App;
