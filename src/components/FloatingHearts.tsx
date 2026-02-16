import { useState } from 'react';

interface Heart {
    id: number;
    left: number;
    size: number;
    animationDuration: number;
    delay: number;
    opacity: number;
}

const generateHearts = (): Heart[] => {
    const newHearts: Heart[] = [];
    for (let i = 0; i < 25; i++) {
        newHearts.push({
            id: i,
            left: Math.random() * 100,
            size: 12 + Math.random() * 18,
            animationDuration: 12 + Math.random() * 18,
            delay: Math.random() * 15,
            opacity: 0.03 + Math.random() * 0.06
        });
    }
    return newHearts;
};

const FloatingHearts = () => {
    const [hearts] = useState<Heart[]>(() => generateHearts());

    return (
        <div className="falling-hearts-container">
            {hearts.map((heart) => (
                <div
                    key={heart.id}
                    className="falling-heart"
                    style={{
                        left: `${heart.left}%`,
                        fontSize: `${heart.size}px`,
                        animationDuration: `${heart.animationDuration}s`,
                        animationDelay: `${heart.delay}s`,
                        opacity: heart.opacity
                    }}
                >
                    ♥
                </div>
            ))}
        </div>
    );
};

export default FloatingHearts;
