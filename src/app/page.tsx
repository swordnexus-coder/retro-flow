'use client';

import React from 'react';
import LCD from '@/components/Radio/LCD';
import Knob from '@/components/Radio/Knob';
import Selector from '@/components/Radio/Selector';
import VU from '@/components/Radio/VU';
import { useAudioPlayer } from '@/hooks/useAudioPlayer';
import { stations } from '@/data/stations';

export default function RadioPage() {
  const {
    currentStation,
    isPlaying,
    volume,
    setVolume,
    togglePlay,
    playStation,
    audioRef,
    analyser,
    error,
    isLoading
  } = useAudioPlayer();

  return (
    <main className='min-h-screen bg-stone-900 flex items-center justify-center p-4'>
      <div className='relative w-full max-w-2xl bg-[#3d2b1f] rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-8 border-[#2a1d15] p-6 md:p-10'>
        <div className='absolute inset-0 opacity-10 pointer-events-none rounded-lg overflow-hidden'
          style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/wood-pattern.png")' }}></div>

        <div className='relative bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-500 rounded-lg p-6 md:p-8 shadow-inner border-2 border-zinc-600'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='flex flex-col items-center justify-between py-4 space-y-8'>
              <div className='flex flex-col items-center gap-2'>
                <span className='text-[10px] uppercase font-bold text-zinc-700'>Power</span>
                <button
                  onClick={togglePlay}
                  disabled={isLoading}
                  className={'w-12 h-12 rounded-full border-2 border-zinc-600 shadow-lg flex items-center justify-center transition-all ' +
                    (isPlaying ? 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 'bg-zinc-700') +
                    (isLoading ? ' opacity-50 cursor-not-allowed' : '')}
                >
                  <div className={'w-3 h-3 rounded-full ' + (isPlaying ? 'bg-red-200' : 'bg-zinc-500')}></div>
                </button>
              </div>
              <Knob label='Volume' value={volume * 100} onChange={(v) => setVolume(v / 100)} />
            </div>

            <div className='md:col-span-2 flex flex-col gap-6'>
              <LCD
                stationName={error || (isLoading ? 'Loading...' : currentStation?.name || 'RetroFlow')}
                frequency={currentStation?.frequency || '---'}
                isPlaying={isPlaying}
              />
              <div className='flex items-center justify-between gap-4'>
                <VU isPlaying={isPlaying} analyser={analyser} />
                <div className='hidden md:block text-zinc-800 font-serif italic text-right'>
                  <h1 className='text-2xl font-bold tracking-tighter'>RetroFlow</h1>
                  <p className='text-xs opacity-75'>High Fidelity Radio</p>
                </div>
              </div>
            </div>
          </div>

          <div className='mt-8 pt-8 border-t border-zinc-500/30'>
            <div className='flex flex-col gap-2'>
              <span className='text-[10px] uppercase font-bold text-zinc-700 text-center mb-2 tracking-widest'>Station Presets</span>
              <Selector
                stations={stations}
                currentStationId={currentStation?.id || null}
                onSelect={playStation}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
