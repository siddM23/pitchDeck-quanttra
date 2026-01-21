import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';

const BoxesCore = ({ className, ...rest }) => {
    const rows = 15;
    const cols = 25;
    const [hoveredBox, setHoveredBox] = useState(null);
    const [activeBoxes, setActiveBoxes] = useState(new Set());

    const colors = [
        '#ec4899', // Pink
        '#8b5cf6', // Violet
        '#6366f1', // Indigo
        '#3b82f6', // Blue
        '#06b6d4', // Cyan
        '#a855f7', // Purple
    ];

    // Create random pulse animation on mount
    useEffect(() => {
        const interval = setInterval(() => {
            const newActive = new Set();
            const numToActivate = Math.floor(Math.random() * 8) + 3;
            for (let i = 0; i < numToActivate; i++) {
                const randomRow = Math.floor(Math.random() * rows);
                const randomCol = Math.floor(Math.random() * cols);
                newActive.add(`${randomRow}-${randomCol}`);
            }
            setActiveBoxes(newActive);
        }, 800);

        return () => clearInterval(interval);
    }, []);

    const getRandomColor = useCallback(() => {
        return colors[Math.floor(Math.random() * colors.length)];
    }, []);

    const boxGrid = useMemo(() => {
        const grid = [];
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                grid.push({ row: i, col: j, key: `${i}-${j}`, color: getRandomColor() });
            }
        }
        return grid;
    }, []);

    return (
        <div
            style={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
                zIndex: 0,
            }}
            className={className}
            {...rest}
        >
            {/* Animated gradient background */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at 50% 50%, #1a103d 0%, #030014 70%)',
            }} />

            {/* Grid container */}
            <div
                style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%) rotateX(55deg) rotateZ(-45deg) scale(1.2)',
                    transformStyle: 'preserve-3d',
                    display: 'grid',
                    gridTemplateColumns: `repeat(${cols}, 50px)`,
                    gridTemplateRows: `repeat(${rows}, 50px)`,
                    gap: '1px',
                }}
            >
                {boxGrid.map(({ row, col, key, color }) => {
                    const isActive = activeBoxes.has(key);
                    const isHovered = hoveredBox === key;

                    return (
                        <motion.div
                            key={key}
                            onMouseEnter={() => setHoveredBox(key)}
                            onMouseLeave={() => setHoveredBox(null)}
                            animate={{
                                backgroundColor: isHovered || isActive ? color : 'rgba(255,255,255,0.02)',
                                boxShadow: isHovered || isActive
                                    ? `0 0 30px ${color}, 0 0 60px ${color}50`
                                    : 'none',
                                scale: isHovered ? 1.1 : 1,
                            }}
                            transition={{
                                duration: isHovered ? 0.1 : 0.4,
                                ease: 'easeOut'
                            }}
                            style={{
                                width: '50px',
                                height: '50px',
                                border: '1px solid rgba(255, 255, 255, 0.05)',
                                borderRadius: '4px',
                                cursor: 'pointer',
                            }}
                        />
                    );
                })}
            </div>

            {/* Center glow */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '600px',
                    height: '600px',
                    background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)',
                    pointerEvents: 'none',
                    filter: 'blur(40px)'
                }}
            />

            {/* Gradient overlays for edges */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at center, transparent 30%, #030014 85%)',
                pointerEvents: 'none'
            }} />
        </div>
    );
};

export const Boxes = React.memo(BoxesCore);
