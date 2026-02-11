import React, { useState } from "react";
import { Typography, Paper, Box } from "@mui/material";
import { CloudUpload, CheckCircle } from "@mui/icons-material";
import type { AudioFile } from "../types/audio";

interface Props {
  onUpload: (files: AudioFile[]) => void;
}

const FileUploader: React.FC<Props> = ({ onUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadCount, setUploadCount] = useState(0);

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        if (typeof reader.result === "string") {
          resolve(reader.result);
        } else {
          reject("Conversion failed");
        }
      };

      reader.onerror = () => reject("File reading error");

      reader.readAsDataURL(file);
    });
  };

  const handleFiles = async (files: FileList | null) => {
    if (!files) return;

    const audioFiles: AudioFile[] = [];

    for (const file of Array.from(files)) {
      if (!file.type.startsWith("audio/")) {
        alert("Only audio files allowed!");
        continue;
      }

      const base64 = await convertToBase64(file);

      audioFiles.push({
        id: crypto.randomUUID(),
        name: file.name,
        file: file,
        url: base64,
      });
    }

    if (audioFiles.length > 0) {
      onUpload(audioFiles);
      setUploadCount((prev) => prev + audioFiles.length);
    }
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  return (
    <Paper
      elevation={isDragging ? 12 : 6}
      sx={{
        background: isDragging
          ? "linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%)"
          : "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
        border: "3px dashed",
        borderColor: isDragging ? "#667eea" : "rgba(102, 126, 234, 0.2)",
        p: 6,
        textAlign: "center",
        mb: 4,
        mt: 3,
        cursor: "pointer",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        "&:hover": {
          borderColor: "#667eea",
          boxShadow: "0 12px 40px rgba(102, 126, 234, 0.2)",
          transform: "translateY(-4px)",
        },
        borderRadius: 3,
        position: "relative",
        overflow: "hidden",
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: isDragging
            ? "radial-gradient(circle at 50% 50%, rgba(102, 126, 234, 0.1) 0%, transparent 70%)"
            : "transparent",
          pointerEvents: "none",
          transition: "all 0.3s ease",
        }}
      />

      <Box sx={{ position: "relative", zIndex: 1 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mb: 3,
            animation: isDragging ? "bounce 0.6s ease-in-out infinite" : "none",
            "@keyframes bounce": {
              "0%, 100%": { transform: "translateY(0)" },
              "50%": { transform: "translateY(-10px)" },
            },
          }}
        >
          {uploadCount > 0 ? (
            <CheckCircle
              sx={{
                fontSize: "5rem",
                color: "#667eea",
                filter: "drop-shadow(0 4px 12px rgba(102, 126, 234, 0.3))",
              }}
            />
          ) : (
            <CloudUpload
              sx={{
                fontSize: "5rem",
                color: "#667eea",
                filter: "drop-shadow(0 4px 12px rgba(102, 126, 234, 0.3))",
              }}
            />
          )}
        </Box>

        <Typography
          variant="h5"
          sx={{
            fontWeight: 800,
            mb: 1,
            color: "#333",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {uploadCount > 0
            ? `${uploadCount} file${uploadCount > 1 ? "s" : ""} uploaded!`
            : "Drag & Drop Your Audio Files"}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "#666",
            mb: 3,
            fontWeight: 500,
          }}
        >
          {isDragging ? "Drop your files here!" : "or click below to browse"}
        </Typography>

        <input
          type="file"
          multiple
          accept="audio/*"
          hidden
          id="upload-input"
          onChange={(e) => handleFiles(e.target.files)}
        />

        <label htmlFor="upload-input" style={{ cursor: "pointer" }}>
          <Box
            sx={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              padding: "14px 40px",
              borderRadius: "25px",
              display: "inline-block",
              fontWeight: 700,
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              userSelect: "none",
              "&:hover": {
                transform: "translateY(-3px)",
                boxShadow: "0 12px 32px rgba(102, 126, 234, 0.4)",
              },
              "&:active": {
                transform: "translateY(-1px)",
              },
            }}
            component="div"
          >
            Choose Files
          </Box>
        </label>
      </Box>
    </Paper>
  );
};

export default FileUploader;
