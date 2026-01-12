'use client';

import React from 'react';
import { RadioStation } from '../../types/radio';

interface SelectorProps {
    stations: RadioStation[];
    currentStationId: number | null;
    onSelect: (station: RadioStation) => void;
}

const Selector: React.FC<SelectorProps> = ({ stations, currentStationId, onSelect }) => {
    return (
        <div className='flex gap-2 justify-center bg-zinc-800 p-2 rounded shadow-inner border border-zinc-700'>
            {stations.map((station) => {
                const isActive = currentStationId === station.id;
                return (
                    <button
                        key={station.id}
                        onClick={() => onSelect(station)}
                        className={'relative h-12 flex-1 min-w-[3rem] rounded-sm transition-all transform active:scale-95 duration-200 group ' +
                            (isActive
                                ? 'bg-zinc-700 mt-1 shadow-[inset_0_2px_5px_rgba(0,0,0,0.5)] border-t-0'
                                : 'bg-zinc-600 -mt-0.5 shadow-[0_2px_4px_rgba(0,0,0,0.5)] border-t border-zinc-500 hover:bg-zinc-500')}
                    >
                        {/* LED Indicator */}
                        <div className={'absolute top-1 left-1/2 -translate-x-1/2 w-2 h-1 rounded-full transition-colors ' +
                            (isActive ? 'bg-orange-500 shadow-[0_0_5px_orange]' : 'bg-transparent group-hover:bg-orange-900')}></div>

                        <span className='absolute bottom-1.5 left-1/2 -translate-x-1/2 text-[10px] font-bold text-zinc-300'>CH{station.id}</span>
                    </button>
                );
            })}
        </div>
    );
};

export default Selector;
