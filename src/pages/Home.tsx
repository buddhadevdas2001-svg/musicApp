
import  { useState } from 'react';
import FileUploader from '../components/FileUploader';
import AudioPlayer from '../components/AudioPlayer';
import AudioList from '../components/AudioList';
import ViewToggleButton from '../components/ViewToggleButton';

const Home = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [currentSongIndex, setCurrentSongIndex] = useState<number>(0);
  const [isGridView, setIsGridView] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const handleUpload = (newFiles: File[]) => {
    setFiles((prevFiles) => [...prevFiles, ...newFiles]);
  };

  const handlePlay = (index: number) => {
    setCurrentSongIndex(index);
    setIsPlaying(true);
  };

  const handleNext = () => {
    setCurrentSongIndex((prevIndex) => (prevIndex + 1) % files.length);
  };

  const handlePrev = () => {
    setCurrentSongIndex((prevIndex) => (prevIndex - 1 + files.length) % files.length);
  };

  const handlePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  const toggleView = () => {
    setIsGridView(!isGridView);
  };

  return (
    <div className="home">
      <FileUploader onUpload={handleUpload} />
      <ViewToggleButton isGridView={isGridView} toggleView={toggleView} />
      <AudioList
        files={files}
        onPlay={handlePlay}
        currentSongIndex={currentSongIndex}
        isGridView={isGridView}
      />
      {files.length > 0 && (
        <AudioPlayer
          audioList={files}
          currentIndex={currentSongIndex}
          onNext={handleNext}
          onPrev={handlePrev}
          onPlayPause={handlePlayPause}
          isPlaying={isPlaying}
        />
      )}
    </div>
  );
};

export default Home;
