import React, { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { MAX_FILE_SIZE_MB, ALLOWED_FILE_TYPES } from '../constants';

interface ImageUploaderProps {
  onImageSelected: (file: File | null) => void;
  selectedImage: File | null;
  disabled: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ 
  onImageSelected, 
  selectedImage,
  disabled 
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (file: File) => {
    setError(null);
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      setError('Unsupported file type. Please upload JPG, PNG, or WEBP.');
      return;
    }
    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setError(`File size too large. Max ${MAX_FILE_SIZE_MB}MB.`);
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    onImageSelected(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const clearImage = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    onImageSelected(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="w-full max-w-md mx-auto mb-10">
      <input
        ref={fileInputRef}
        type="file"
        accept={ALLOWED_FILE_TYPES.join(',')}
        onChange={handleChange}
        className="hidden"
        disabled={disabled}
      />

      {!selectedImage ? (
        <div
          className={`relative border-4 border-black border-dashed rounded-3xl p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer h-72 bg-white cartoon-shadow
            ${dragActive ? 'bg-blue-50 scale-105' : 'hover:bg-blue-50 hover:scale-[1.02]'}
            ${disabled ? 'opacity-50 cursor-not-allowed grayscale' : ''}
          `}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => !disabled && fileInputRef.current?.click()}
        >
          <div className="bg-cyan-300 p-5 rounded-full mb-4 border-2 border-black">
            <Upload className="text-black" size={32} strokeWidth={2.5} />
          </div>
          <p className="text-black font-bold text-xl mb-1">Upload Photo</p>
          <p className="text-gray-600 font-medium">Click or Drag & Drop</p>
          <div className="mt-4 px-3 py-1 bg-yellow-300 border-2 border-black rounded-full text-xs font-bold transform rotate-3">
             Max {MAX_FILE_SIZE_MB}MB
          </div>
          {error && <p className="text-red-600 font-bold mt-4 bg-red-100 px-3 py-1 rounded border-2 border-red-500">{error}</p>}
        </div>
      ) : (
        <div className="relative rounded-3xl overflow-hidden bg-white group border-4 border-black cartoon-shadow">
          <img 
            src={previewUrl!} 
            alt="Preview" 
            className="w-full h-72 object-cover"
          />
          <div className="absolute top-3 right-3">
            <button
              onClick={clearImage}
              disabled={disabled}
              className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-xl border-2 border-black shadow-sm transition-all hover:scale-110"
            >
              <X size={24} strokeWidth={3} />
            </button>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-white border-t-4 border-black p-3">
             <div className="flex items-center gap-2 text-sm font-bold text-black">
                <ImageIcon size={20} strokeWidth={2.5} />
                <span className="truncate">{selectedImage.name}</span>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};