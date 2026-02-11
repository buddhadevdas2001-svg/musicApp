import { useEffect, useState } from "react";
import FileUploader from "../components/FileUploader"
import AudioList from "../components/AudioList";
import AudioPlayer from "../components/AudioPlayer";
import ViewToggleButton from "../components/ViewToggleButton";
import type { AudioFile } from "../types/audio";
import { Container, Typography, Box, Fade } from "@mui/material";
import { MusicNote } from "@mui/icons-material";

const LOCAL_KEY = "music-player-audios";

const Home = () => {
  const [audios, setAudios] = useState<AudioFile[]>(() => {
    const saved = localStorage.getItem(LOCAL_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved audios", e);
        return [];
      }
    }
    return [];
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [view, setView] = useState<"list" | "grid">("list");

  // Save to localStorage (without File objects to avoid quota issues)
  useEffect(() => {
    try {
      // Only save the data we need (id, name, url), not the File object
      const dataToSave = audios.map(({ id, name, url }) => ({ id, name, url }));
      localStorage.setItem(LOCAL_KEY, JSON.stringify(dataToSave));
    } catch (e) {
      console.error("Failed to save audios to localStorage", e);
    }
  }, [audios]);

  const handleUpload = (newFiles: AudioFile[]) => {
    setAudios((prev) => [...prev, ...newFiles]);
  };

  const handleRename = (id: string, name: string) => {
    setAudios((prev) =>
      prev.map((audio) => (audio.id === id ? { ...audio, name } : audio))
    );
  };

  return (
    <Container maxWidth="md" sx={{ pb: 16, pt: 4 }}>
      <Fade in={true} timeout={800}>
        <Box sx={{ textAlign: "center", mb: 5 }}>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 2,
              mb: 2,
              animation: "pulse 2s ease-in-out infinite",
              "@keyframes pulse": {
                "0%, 100%": {
                  opacity: 1,
                },
                "50%": {
                  opacity: 0.8,
                },
              },
            }}
          >
            <Box
              sx={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: "50%",
                padding: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 8px 24px rgba(102, 126, 234, 0.4)",
              }}
            >
              <MusicNote sx={{ fontSize: 32, color: "white" }} />
            </Box>
          </Box>

          <Typography
            variant="h2"
            sx={{
              fontWeight: 900,
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: 1,
              fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
            }}
          >
            Music Player
          </Typography>

          <Typography
            variant="subtitle1"
            sx={{
              color: "#666",
              fontWeight: 600,
              fontSize: { xs: "0.95rem", sm: "1rem", md: "1.1rem" },
              letterSpacing: 0.5,
            }}
          >
            Your Personal Audio Library
          </Typography>
        </Box>
      </Fade>

      <FileUploader onUpload={handleUpload} />

      {audios.length > 0 && (
        <Fade in={true} timeout={600}>
          <Box>
            <ViewToggleButton view={view} setView={setView} />
            <AudioList
              audios={audios}
              currentIndex={currentIndex}
              setCurrentIndex={setCurrentIndex}
              view={view}
              onRename={handleRename}
            />
          </Box>
        </Fade>
      )}

      <AudioPlayer
        audios={audios}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
      />
    </Container>
  );
};

export default Home;
