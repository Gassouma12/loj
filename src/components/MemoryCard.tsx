import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import type { Memory } from '../data/memories';

interface MemoryCardProps {
    memory: Memory | null;
    onClose: () => void;
}

const MemoryCard = ({ memory, onClose }: MemoryCardProps) => {
    const [fullscreen, setFullscreen] = useState(false);
    if (!memory) return null;

    return (
        <AnimatePresence>
            {fullscreen && (
                <motion.div
                    className="fullscreen-image-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setFullscreen(false)}
                    style={{ zIndex: 2000 }}
                >
                    <img
                        src={memory.modalImage || memory.image}
                        alt={memory.title}
                        className="fullscreen-image"
                        onClick={e => e.stopPropagation()}
                    />
                </motion.div>
            )}
            <motion.div
                className="memory-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            >
                <motion.div
                    className="polaroid-card"
                    initial={{
                        opacity: 0,
                        scale: 0.5,
                        rotateY: -180,
                        y: 100
                    }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                        rotateY: 0,
                        y: 0
                    }}
                    exit={{
                        opacity: 0,
                        scale: 0.5,
                        rotateY: 180,
                        y: -100
                    }}
                    transition={{
                        duration: 0.6,
                        type: "spring",
                        stiffness: 80,
                        damping: 15
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="polaroid-inner">
                        <div className="polaroid-front">
                            <div className="polaroid-image-container">
                                <img
                                    src={memory.modalImage || memory.image}
                                    alt={memory.title}
                                    className="polaroid-image"
                                    style={{ cursor: 'zoom-in' }}
                                    onClick={e => { e.stopPropagation(); setFullscreen(true); }}
                                />
                            </div>
                            <div className="polaroid-content">
                                <h2 className="polaroid-title">{memory.title}</h2>
                                <p className="polaroid-caption">{memory.caption}</p>
                            </div>
                        </div>
                        <div className="polaroid-back">
                            <p className="polaroid-message">{memory.message}</p>
                        </div>
                    </div>

                    <motion.button
                        className="close-button"
                        onClick={onClose}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        ✕
                    </motion.button>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default MemoryCard;
