import { Box, IconButton, Slider, Typography, Paper, LinearProgress } from "@mui/material";
import { SkipNext, SkipPrevious, PlayArrow, Pause } from "@mui/icons-material";
import React, { useEffect, useRef, useState } from "react";
import type { AudioFile } from "../types/audio";

interface Props {
  audios: AudioFile[];
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
}

const AudioPlayer: React.FC<Props> = ({
  audios,
  currentIndex,
  setCurrentIndex,
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const currentAudio = audios[currentIndex];

  useEffect(() => {
    if (audioRef.current && currentAudio) {
      audioRef.current.load();
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.then(() => setPlaying(true)).catch(() => setPlaying(false));
      }
    }
  }, [currentAudio, currentIndex]);

  const handleNext = () => {
    if (currentIndex < audios.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setProgress(
        (audioRef.current.currentTime / audioRef.current.duration) * 100
      );
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <Paper
      elevation={12}
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        p: 0,
        borderRadius: 0,
        zIndex: 1000,
      }}
    >
      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          height: 3,
          background: "rgba(255, 255, 255, 0.1)",
          "& .MuiLinearProgress-bar": {
            background: "linear-gradient(90deg, #fff 0%, #e0e7ff 100%)",
            borderRadius: 2,
          },
        }}
      />

      {currentAudio ? (
        <Box sx={{ p: 1.5 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.8 }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "6px",
                background: "rgba(255, 255, 255, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backdropFilter: "blur(10px)",
              }}
            >
              <Typography sx={{ fontSize: "0.8rem" }}>♪</Typography>
            </Box>

            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 700,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  fontSize: "0.8rem",
                  display: "block",
                  lineHeight: 1.2,
                }}
              >
                {currentAudio.name}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  opacity: 0.7,
                  fontSize: "0.7rem",
                  lineHeight: 1.2,
                }}
              >
                {formatTime(currentTime)} / {formatTime(duration)}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 0.3, mb: 0.8 }}>
            <IconButton
              onClick={handlePrev}
              disabled={currentIndex === 0}
              size="small"
              sx={{
                color: "white",
                width: 32,
                height: 32,
                transition: "all 0.3s ease",
                "&:hover:not(:disabled)": {
                  transform: "scale(1.1)",
                  background: "rgba(255, 255, 255, 0.15)",
                },
                "&:disabled": {
                  opacity: 0.4,
                },
              }}
            >
              <SkipPrevious sx={{ fontSize: "1rem" }} />
            </IconButton>

            <IconButton
              onClick={() => {
                if (playing) {
                  audioRef.current?.pause();
                } else {
                  audioRef.current?.play();
                }
                setPlaying(!playing);
              }}
              sx={{
                color: "white",
                background: "rgba(255, 255, 255, 0.2)",
                backdropFilter: "blur(10px)",
                width: 36,
                height: 36,
                padding: 0,
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                  transform: "scale(1.1)",
                  background: "rgba(255, 255, 255, 0.3)",
                },
              }}
            >
              {playing ? (
                <Pause sx={{ fontSize: "1rem" }} />
              ) : (
                <PlayArrow sx={{ fontSize: "1rem" }} />
              )}
            </IconButton>

            <IconButton
              onClick={handleNext}
              disabled={currentIndex === audios.length - 1}
              size="small"
              sx={{
                color: "white",
                width: 32,
                height: 32,
                transition: "all 0.3s ease",
                "&:hover:not(:disabled)": {
                  transform: "scale(1.1)",
                  background: "rgba(255, 255, 255, 0.15)",
                },
                "&:disabled": {
                  opacity: 0.4,
                },
              }}
            >
              <SkipNext sx={{ fontSize: "1rem" }} />
            </IconButton>
          </Box>

          <Slider
            value={progress}
            onChange={(_, value) => {
              if (audioRef.current && typeof value === "number") {
                audioRef.current.currentTime =
                  (value / 100) * audioRef.current.duration;
              }
            }}
            sx={{
              color: "white",
              height: 3,
              "& .MuiSlider-thumb": {
                backgroundColor: "white",
                width: 10,
                height: 10,
                transition: "all 0.2s ease",
                "&:hover": {
                  boxShadow: "0 0 0 4px rgba(255, 255, 255, 0.16)",
                },
              },
              "& .MuiSlider-track": {
                background: "linear-gradient(90deg, #fff 0%, #e0e7ff 100%)",
              },
              "& .MuiSlider-rail": {
                background: "rgba(255, 255, 255, 0.2)",
              },
            }}
          />

          <audio
            ref={audioRef}
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleNext}
            onLoadedMetadata={handleLoadedMetadata}
          >
            <source src={currentAudio.url} />
          </audio>
        </Box>
      ) : (
        <Box sx={{ p: 3, textAlign: "center", opacity: 0.7 }}>
          <Typography>No audio files uploaded</Typography>
        </Box>
      )}
    </Paper>
  );
};

export default AudioPlayer;

