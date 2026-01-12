import React, { useEffect, useState } from 'react';

interface VUProps {
  isPlaying: boolean;
  analyser: AnalyserNode | null;
}

const VU: React.FC<VUProps> = ({ isPlaying, analyser }) => {
  const [level, setLevel] = useState(0);

  useEffect(() => {
    if (!isPlaying || !analyser) {
      return;
    }

    let animationFrameId: number;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const updateLevel = () => {
      analyser.getByteFrequencyData(dataArray);

      // Calculate average volume level
      let sum = 0;
      for (let i = 0; i < bufferLength; i++) {
        sum += dataArray[i];
      }
      const average = sum / bufferLength;

      setLevel(average * 2); // Boost sensitivity
      animationFrameId = requestAnimationFrame(updateLevel);
    };

    updateLevel();

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      setLevel(0);
    };
  }, [isPlaying, analyser]);

  const rotation = (level / 128) * 90 - 45;

  return (
    <div className='bg-zinc-200 border-2 border-zinc-500 rounded-sm w-32 h-20 relative overflow-hidden shadow-inner'>
      <div className='absolute bottom-1 left-1/2 -translate-x-1/2 text-[8px] font-bold text-zinc-500'>VU METER</div>
      <div
        className='absolute bottom-2 left-1/2 w-0.5 h-16 bg-red-600 origin-bottom transition-transform duration-75 ease-out'
        style={{ transform: 'translateX(-50%) rotate(' + rotation + 'deg)' }}
      ></div>
      <div className='absolute inset-0 flex justify-between px-2 pt-2'>
        <span className='text-[8px] font-bold text-zinc-400'>-20</span>
        <span className='text-[8px] font-bold text-zinc-400'>-10</span>
        <span className='text-[8px] font-bold text-zinc-400'>-5</span>
        <span className='text-[8px] font-bold text-zinc-400'>0</span>
        <span className='text-[8px] font-bold text-red-500'>+3</span>
      </div>
    </div>
  );
};

export default VU;
