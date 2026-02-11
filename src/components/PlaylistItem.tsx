import { Card, CardContent, Typography, TextField, Box, ListItemButton } from "@mui/material";
import { MusicNote, Edit } from "@mui/icons-material";
import { useState } from "react";
import type { AudioFile } from "../types/audio";

interface Props {
  audio: AudioFile;
  isActive: boolean;
  onClick: () => void;
  onRename: (id: string, name: string) => void;
}

const PlaylistItem: React.FC<Props> = ({
  audio,
  isActive,
  onClick,
  onRename,
}) => {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(audio.name);

  const handleBlur = () => {
    setEditing(false);
    onRename(audio.id, name);
  };

  return (
    <Card
      sx={{
        background: isActive 
          ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" 
          : "linear-gradient(135deg, #ffffff 0%, #f5f7ff 100%)",
        color: isActive ? "white" : "inherit",
        cursor: "pointer",
        mb: 2.5,
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        border: isActive ? "none" : "1px solid rgba(102, 126, 234, 0.1)",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: isActive
            ? "0 12px 32px rgba(102, 126, 234, 0.4)"
            : "0 12px 32px rgba(102, 126, 234, 0.15)",
        },
        borderRadius: 2.5,
        overflow: "hidden",
        position: "relative",
        "&::before": isActive ? {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
          pointerEvents: "none",
        } : {},
      }}
    >
      <Box
        component={ListItemButton}
        onClick={onClick}
        sx={{
          p: 0,
          "&:hover": {
            backgroundColor: "transparent",
          },
        }}
      >
        <CardContent
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            width: "100%",
            padding: "20px 24px !important",
            minHeight: "72px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 50,
              height: 50,
              borderRadius: "12px",
              background: isActive
                ? "rgba(255, 255, 255, 0.2)"
                : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              flexShrink: 0,
            }}
          >
            <MusicNote
              sx={{
                fontSize: 28,
                color: isActive ? "white" : "white",
              }}
            />
          </Box>

          {editing ? (
            <TextField
              value={name}
              size="small"
              autoFocus
              onChange={(e) => setName(e.target.value)}
              onBlur={handleBlur}
              onKeyPress={(e) => e.key === "Enter" && handleBlur()}
              onClick={(e) => e.stopPropagation()}
              sx={{
                flex: 1,
                "& .MuiOutlinedInput-root": {
                  color: isActive ? "white" : "inherit",
                  "& fieldset": {
                    borderColor: isActive ? "rgba(255, 255, 255, 0.5)" : "inherit",
                  },
                  "&:hover fieldset": {
                    borderColor: isActive ? "white" : "inherit",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: isActive ? "white" : "inherit",
                  },
                },
                "& .MuiOutlinedInput-input": {
                  padding: "8px 12px",
                },
              }}
            />
          ) : (
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                onDoubleClick={() => setEditing(true)}
                sx={{
                  fontWeight: isActive ? 700 : 600,
                  fontSize: "1rem",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  cursor: "text",
                  transition: "all 0.2s ease",
                }}
              >
                {audio.name}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  opacity: 0.7,
                  display: "block",
                  mt: 0.5,
                }}
              >
                Double-click to edit
              </Typography>
            </Box>
          )}

          {!editing && (
            <Edit
              sx={{
                fontSize: 18,
                opacity: 0.6,
                transition: "all 0.2s ease",
                "&:hover": {
                  opacity: 1,
                },
              }}
            />
          )}
        </CardContent>
      </Box>
    </Card>
  );
};

export default PlaylistItem;
