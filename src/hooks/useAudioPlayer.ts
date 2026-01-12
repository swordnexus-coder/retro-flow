'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { RadioStation } from '../types/radio';

export const useAudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStation, setCurrentStation] = useState<RadioStation | null>(null);
  const [volume, setVolume] = useState<number>(0.7);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [metadata, setMetadata] = useState<string>('');

  // Refs for Audio Architecture
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize Audio & Web Audio API (Once)
  useEffect(() => {
    // 1. Create Audio Element
    const audio = new Audio();
    audio.crossOrigin = 'anonymous';
    audioRef.current = audio;

    // 2. Create Audio Context & Analyser
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

    if (AudioContextClass) {
      const ctx = new AudioContextClass();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;

      try {
        // Create source only once
        const source = ctx.createMediaElementSource(audio);
        source.connect(analyser);
        analyser.connect(ctx.destination);

        sourceRef.current = source;
        analyserRef.current = analyser;
        audioContextRef.current = ctx;
      } catch (e) {
        console.error('Audio Context Setup Failed:', e);
      }
    }

    return () => {
      audio.pause();
      audio.src = '';
      if (audioContextRef.current) {
        audioContextRef.current.close().catch(console.error);
      }
    };
  }, []);

  // Sync Volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Load Volume from LocalStorage
  useEffect(() => {
    const savedVolume = localStorage.getItem('retro-flow-volume');
    if (savedVolume) {
      const parsed = parseFloat(savedVolume);
      if (!isNaN(parsed)) setVolume(Math.max(0, Math.min(1, parsed)));
    }
  }, []);

  const handleReconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);

    console.log('Attempting Reconnect...');
    reconnectTimeoutRef.current = setTimeout(() => {
      if (audioRef.current && audioRef.current.currentSrc) {
        console.log('Reconnecting now...');
        audioRef.current.load();
        audioRef.current.play().catch(e => console.error('Reconnect failed', e));
      }
    }, 5000);
  }, []);

  // Event Listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleCanPlay = () => {
      console.log('Audio Can Play');
      setIsLoading(false);
      setError(null);
    };

    const handleWaiting = () => {
      console.log('Audio Buffering...');
      setIsLoading(true);
    };

    const handleError = (e: Event) => {
      console.error('Stream Error Event:', e);
      setIsLoading(false);
      setError('Signal Lost');
      handleReconnect();
    };

    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('error', handleError);
    audio.addEventListener('stalled', handleError);

    return () => {
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('stalled', handleError);
    };
  }, [handleReconnect]);

  const playStation = useCallback((station: RadioStation) => {
    if (!audioRef.current) return;

    // Resume AudioContext if suspended (browser requirements)
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume().catch(console.error);
    }

    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }

    setIsLoading(true);
    setError(null);
    setCurrentStation(station);
    setMetadata(station.genre);

    try {
      audioRef.current.src = station.url;
      audioRef.current.load();

      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setError(null);
          })
          .catch((err) => {
            if (err.name === 'AbortError') {
              console.log('Fast switch ignored');
            } else {
              console.error('Playback Error:', err);
              setIsPlaying(false);
              setIsLoading(false);
              setError('Playback Error');
            }
          });
      }
    } catch (e) {
      console.error('Audio Exception:', e);
      setError('Exception');
    }
  }, []);

  const stop = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setIsPlaying(false);
    setIsLoading(false);
    if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      stop();
    } else if (currentStation) {
      if (audioRef.current) {
        if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
          audioContextRef.current.resume();
        }
        audioRef.current.play().catch(console.error);
        setIsPlaying(true);
      }
    }
  }, [isPlaying, currentStation, stop]);

  const updateVolume = useCallback((val: number) => {
    const v = Math.max(0, Math.min(1, val));
    setVolume(v);
    localStorage.setItem('retro-flow-volume', v.toString());
  }, []);

  return {
    isPlaying,
    currentStation,
    volume,
    setVolume: updateVolume,
    isLoading,
    error,
    metadata,
    togglePlay,
    playStation,
    stop,
    audioRef,
    analyser: analyserRef.current // Exposed safely
  };
};