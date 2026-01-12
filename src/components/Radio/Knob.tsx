'use client';

import React from 'react';

interface KnobProps {
    label: string;
    value: number; // 0 to 100
    onChange: (value: number) => void;
}

const Knob: React.FC<KnobProps> = ({ label, value, onChange }) => {
    const rotation = -135 + (value / 100) * 270; // -135deg to +135deg

    const handleMouseDown = (e: React.MouseEvent) => {
        const startY = e.clientY;
        const startValue = value;

        const handleMouseMove = (mm: MouseEvent) => {
            const deltaY = startY - mm.clientY;
            const newValue = Math.min(100, Math.max(0, startValue + deltaY));
            onChange(newValue);
        };

        const handleMouseUp = () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    };

    return (
        <div className='flex flex-col items-center gap-2'>
            <div
                className='relative w-16 h-16 rounded-full bg-gradient-to-b from-zinc-200 to-zinc-400 shadow-xl border border-zinc-500 cursor-n-resize group active:cursor-grabbing'
                onMouseDown={handleMouseDown}
            >
                {/* Metallic Texture Effect */}
                <div className='absolute inset-1 rounded-full border border-zinc-300 opacity-50'></div>

                {/* Indicator Line */}
                <div
                    className='absolute top-0 left-1/2 w-1 h-1/2 -ml-0.5 origin-bottom'
                    style={{ transform: `rotate(${rotation}deg)` }}
                >
                    <div className='w-full h-1/3 bg-orange-600 rounded-full mt-1'></div>
                </div>

                {/* Shine */}
                <div className='absolute inset-0 rounded-full bg-gradient-to-tr from-white/40 to-transparent pointer-events-none'></div>
            </div>
            <span className='text-[10px] uppercase font-bold text-zinc-700 tracking-wider'>{label}</span>
        </div>
    );
};

export default Knob;
