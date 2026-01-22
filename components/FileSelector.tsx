
import React, { useRef, useState } from 'react';
import { FileContent } from '../types';

interface FileSelectorProps {
  onFilesSelected: (files: FileContent[]) => void;
  isLoading: boolean;
}

const FileSelector: React.FC<FileSelectorProps> = ({ onFilesSelected, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const processFiles = async (files: FileList | null) => {
    if (!files) return;

    const filePromises = Array.from(files).map((file: File) => {
      return new Promise<FileContent>((resolve) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          // Cast to any for webkitRelativePath as it's a non-standard browser property
          const filePath = (file as any).webkitRelativePath || file.name;
          resolve({
            name: file.name,
            path: filePath,
            content: event.target?.result as string || '',
          });
        };
        reader.readAsText(file);
      });
    });

    const results = await Promise.all(filePromises);
    onFilesSelected(results);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    await processFiles(e.target.files);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!isLoading) {
      setIsDragging(true);
    }
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (!isLoading && e.dataTransfer.files) {
      await processFiles(e.dataTransfer.files);
    }
  };

  return (
    <div className="space-y-4">
      <div 
        onClick={() => !isLoading && fileInputRef.current?.click()}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`group relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-all cursor-pointer
          ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:border-indigo-400 hover:bg-indigo-50/30'}
          ${isDragging ? 'border-indigo-500 bg-indigo-50 scale-[1.02]' : 'border-zinc-300 bg-zinc-50'}`}
      >
        <input
          type="file"
          multiple
          className="hidden"
          ref={fileInputRef}
          onChange={handleFileChange}
          disabled={isLoading}
        />
        <div className={`w-12 h-12 bg-white rounded-full shadow-sm border border-zinc-200 flex items-center justify-center mb-4 transition-transform
          ${isDragging ? 'scale-110 border-indigo-200' : 'group-hover:scale-110'}`}>
          <svg className={`w-6 h-6 ${isDragging ? 'text-indigo-600' : 'text-zinc-500 group-hover:text-indigo-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <p className="text-sm font-medium text-zinc-900">
          {isDragging ? 'Drop files here' : 'Upload Project Files'}
        </p>
        <p className="text-xs text-zinc-500 mt-1 text-center max-w-[200px]">
          Drag & drop or click to select files
        </p>
        
        {isDragging && (
          <div className="absolute inset-0 bg-indigo-600/5 rounded-xl pointer-events-none animate-pulse" />
        )}
      </div>
    </div>
  );
};

export default FileSelector;
