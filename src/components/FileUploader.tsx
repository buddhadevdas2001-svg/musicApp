import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@mui/material";

interface FileUploaderProps {
  onUpload: (files: File[]) => void;
}

const FileUploader: React.FC<FileUploaderProps> = ({ onUpload }) => {
  const [error, setError] = useState<string | null>(null);

  const onDrop = (acceptedFiles: File[]) => {
    const allowedTypes = ["audio/mp3", "audio/wav", "audio/ogg", "audio/mpeg"];

    const audioFiles = acceptedFiles.filter((file) => {
      const isAudio =
        file.type.startsWith("audio/") && allowedTypes.includes(file.type);
      return isAudio;
    });

    if (audioFiles.length === 0) {
      setError("Please upload valid audio files (e.g., .mp3, .wav, .ogg).");
    } else {
      setError(null);
      onUpload(audioFiles);
    }
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: "audio/*",
    multiple: true,
  });

  return (
    <div
      {...getRootProps()}
      className="p-6 border-2 border-dashed border-gray-300 rounded-md shadow-lg hover:bg-gray-100 transition-colors duration-300 cursor-pointer"
    >
      <input {...getInputProps()} />
      <Button
        variant="contained"
        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors"
      >
        Upload Audio Files
      </Button>
      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </div>
  );
};

export default FileUploader;
