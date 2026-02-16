import { motion } from 'framer-motion';
import type { Memory } from '../data/memories';

interface RoomProps {
    memories: Memory[];
    opened: string[];
    onObjectClick: (memory: Memory) => void;
}

const Room = ({ memories, opened, onObjectClick }: RoomProps) => {
    return (
        <div className="room">
            {memories.map((memory) => {
                const isOpened = opened.includes(memory.id);

                return (
                    <motion.div
                        key={memory.id}
                        className={`clickable-object ${isOpened ? 'discovered' : ''}`}
                        style={{
                            top: memory.position.top,
                            left: memory.position.left,
                        }}
                        onClick={() => onObjectClick(memory)}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.5,
                            delay: memories.indexOf(memory) * 0.15,
                            type: "spring",
                            stiffness: 100
                        }}
                    >
                        <img
                            src={memory.image}
                            alt={memory.title}
                            draggable={false}
                        />
                        {isOpened && (
                            <motion.div
                                className="discovered-glow"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                            />
                        )}
                    </motion.div>
                );
            })}
        </div>
    );
};

export default Room;
