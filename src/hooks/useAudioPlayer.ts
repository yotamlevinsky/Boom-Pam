import { useState } from 'react';

export const useAudioPlayer = () => {
  const [audioPlaying, setAudioPlaying] = useState(false);

  const toggleAudio = () => {
    const audio = document.getElementById('startAudio') as HTMLAudioElement;
    if (audio) {
      if (audioPlaying) {
        audio.pause();
        setAudioPlaying(false);
      } else {
        audio.play().catch(e => console.log('Audio play failed:', e));
        setAudioPlaying(true);
      }
    }
  };

  const playStartAudio = () => {
    const audio = document.getElementById('startAudio') as HTMLAudioElement;
    if (audio) {
      audio.play().catch(e => console.log('Audio play failed:', e));
      setAudioPlaying(true);
    }
  };

  return {
    audioPlaying,
    setAudioPlaying,
    toggleAudio,
    playStartAudio
  };
};