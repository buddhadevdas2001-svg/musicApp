import React, {  useRef, useEffect } from 'react';
import { IconButton } from '@mui/material';
import { PlayArrow, Pause, SkipNext, SkipPrevious } from '@mui/icons-material';

interface AudioPlayerProps {
  audioList: File[];
  currentIndex: number;
  onNext: () => void;
  onPrev: () => void;
  onPlayPause: () => void;
  isPlaying: boolean;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({
  audioList,
  currentIndex,
  onNext,
  onPrev,
  onPlayPause,
  isPlaying,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  }, [currentIndex]);

  const handleEnded = () => {
    onNext();
  };

  return (
    <div className="audio-player">
      <audio ref={audioRef} src={URL.createObjectURL(audioList[currentIndex])} onEnded={handleEnded} />
      <div className="controls">
        <IconButton onClick={onPrev}>
          <SkipPrevious />
        </IconButton>
        <IconButton onClick={onPlayPause}>
          {isPlaying ? <Pause /> : <PlayArrow />}
        </IconButton>
        <IconButton onClick={onNext}>
          <SkipNext />
        </IconButton>
      </div>
    </div>
  );
};
//
export default AudioPlayer;
