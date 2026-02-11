import { List, Paper, Box } from "@mui/material";
import PlaylistItem from "./PlaylistItem";
import type { AudioFile } from "../types/audio";

interface Props {
  audios: AudioFile[];
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
  view: "list" | "grid";
  onRename: (id: string, name: string) => void;
}

const AudioList: React.FC<Props> = ({
  audios,
  currentIndex,
  setCurrentIndex,
  view,
  onRename,
}) => {
  if (view === "grid") {
    return (
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
          },
          gap: 3,
          animation: "fadeInUp 0.6s ease-out",
          "@keyframes fadeInUp": {
            from: {
              opacity: 0,
              transform: "translateY(20px)",
            },
            to: {
              opacity: 1,
              transform: "translateY(0)",
            },
          },
        }}
      >
        {audios.map((audio, index) => (
          <PlaylistItem
            key={audio.id}
            audio={audio}
            isActive={index === currentIndex}
            onClick={() => setCurrentIndex(index)}
            onRename={onRename}
          />
        ))}
      </Box>
    );
  }

  return (
    <Paper
      elevation={6}
      sx={{
        borderRadius: 3,
        overflow: "hidden",
        background: "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
        transition: "all 0.3s ease",
        animation: "fadeInUp 0.6s ease-out",
        "@keyframes fadeInUp": {
          from: {
            opacity: 0,
            transform: "translateY(20px)",
          },
          to: {
            opacity: 1,
            transform: "translateY(0)",
          },
        },
      }}
    >
      <List sx={{ p: 3 }}>
        {audios.map((audio, index) => (
          <PlaylistItem
            key={audio.id}
            audio={audio}
            isActive={index === currentIndex}
            onClick={() => setCurrentIndex(index)}
            onRename={onRename}
          />
        ))}
      </List>
    </Paper>
  );
};

export default AudioList;
