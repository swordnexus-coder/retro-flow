'use client';

import React from 'react';

interface LCDProps {
    stationName: string;
    frequency: string;
    isPlaying: boolean;
}

const LCD: React.FC<LCDProps> = ({ stationName, frequency, isPlaying }) => {
    return (
        <div className='relative bg-[#2a3b2a] rounded p-1 border-2 border-[#1a2b1a] shadow-[inset_0_0_10px_rgba(0,0,0,0.5)] overflow-hidden font-mono'>
            {/* Glass Reflection */}
            <div className='absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none z-10'></div>

            {/* Screen Content */}
            <div className='bg-[#3a4b3a] p-3 md:p-4 text-[#d1e6d1] flex flex-col gap-1 relative'>
                {/* Scanlines */}
                <div className='absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 pointer-events-none bg-[length:100%_2px,3px_100%]'></div>

                <div className='flex justify-between items-end relative z-10'>
                    <div className='flex flex-col overflow-hidden w-full'>
                        <span className='text-[10px] opacity-60 uppercase mb-1'>Stereo Tuner</span>
                        <div className='h-8 w-full overflow-hidden relative'>
                            {/* Marquee Effect */}
                            <div className={'whitespace-nowrap ' + (isPlaying ? 'animate-marquee' : '')}>
                                <span className='text-lg md:text-xl font-bold tracking-widest uppercase drop-shadow-[0_0_5px_rgba(209,230,209,0.5)]'>
                                    {stationName} {isPlaying ? ` • ${frequency} MHz • LIVE` : ''}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='flex justify-between border-t border-[#d1e6d1]/20 pt-1 mt-1 relative z-10'>
                    <span className='text-xs'>{frequency} MHz</span>
                    <div className='flex gap-1'>
                        {['FM', 'ST'].map(label => (
                            <span key={label} className={'text-[10px] px-1 rounded ' + (isPlaying ? 'bg-[#d1e6d1] text-[#2a3b2a]' : 'opacity-30')}>
                                {label}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LCD;
