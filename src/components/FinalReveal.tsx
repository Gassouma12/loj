import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface FinalRevealProps {
    isVisible: boolean;
}

interface ConfettiHeart {
    id: number;
    left: number;
    size: number;
    delay: number;
    duration: number;
    rotation: number;
}

const generateHearts = (): ConfettiHeart[] => {
    const hearts: ConfettiHeart[] = [];
    for (let i = 0; i < 50; i++) {
        hearts.push({
            id: i,
            left: Math.random() * 100,
            size: 10 + Math.random() * 20,
            delay: Math.random() * 3,
            duration: 4 + Math.random() * 4,
            rotation: Math.random() * 360
        });
    }
    return hearts;
};

const FinalReveal = ({ isVisible }: FinalRevealProps) => {
    const [confettiHearts] = useState<ConfettiHeart[]>(() => generateHearts());

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className="final-reveal-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5 }}
                >
                    {/* Dark overlay */}
                    <motion.div
                        className="dark-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.85 }}
                        transition={{ duration: 2 }}
                    />

                    {/* Heart rain */}
                    <div className="heart-rain">
                        {confettiHearts.map((heart) => (
                            <motion.div
                                key={heart.id}
                                className="rain-heart"
                                style={{
                                    left: `${heart.left}%`,
                                    fontSize: `${heart.size}px`,
                                }}
                                initial={{
                                    y: -100,
                                    opacity: 0,
                                    rotate: heart.rotation
                                }}
                                animate={{
                                    y: '110vh',
                                    opacity: [0, 1, 1, 0],
                                    rotate: heart.rotation + 360
                                }}
                                transition={{
                                    duration: heart.duration,
                                    delay: heart.delay + 2,
                                    ease: "linear"
                                }}
                            >
                                ♥
                            </motion.div>
                        ))}
                    </div>

                    {/* Final message */}
                    <motion.div
                        className="final-message-container"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5, delay: 1.5 }}
                    >
                        <motion.p
                            className="final-message-line"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 2 }}
                        >
                            You found them all...
                        </motion.p>
                        <motion.p
                            className="final-message-line"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 3.5 }}
                        >
                            Thanks for sharing these moments with me. Happy (late) Valentines!
                        </motion.p>
                        <motion.p
                            className="final-message-love"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1.2, delay: 5 }}
                        >
                            To be continued... 💕
                        </motion.p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default FinalReveal;
