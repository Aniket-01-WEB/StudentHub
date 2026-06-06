import { useState, useRef } from 'react';
import { Upload, X, FileText, Image } from 'lucide-react';

export default function FileUpload({ label, accept, onChange, preview = false, className = '' }) {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef(null);

  const handleFile = (f) => {
    setFile(f);
    onChange?.(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
  };

  const handleChange = (e) => {
    if (e.target.files?.[0]) handleFile(e.target.files[0]);
  };

  const removeFile = () => {
    setFile(null);
    onChange?.(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-surface-700 dark:text-surface-300">{label}</label>
      )}
      {!file ? (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 ${
            dragActive
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/20'
              : 'border-surface-300 dark:border-surface-600 hover:border-primary-400 hover:bg-surface-50 dark:hover:bg-surface-800/50'
          }`}
        >
          <Upload className="w-10 h-10 mx-auto mb-3 text-surface-400" />
          <p className="text-sm font-medium text-surface-600 dark:text-surface-400">
            Drag & drop or <span className="text-primary-500">browse</span>
          </p>
          <p className="text-xs text-surface-400 mt-1">
            {accept || 'All file types supported'}
          </p>
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            onChange={handleChange}
            className="hidden"
          />
        </div>
      ) : (
        <div className="flex items-center gap-3 p-4 bg-surface-50 dark:bg-surface-800 rounded-xl border border-surface-200 dark:border-surface-700">
          {preview && file.type?.startsWith('image/') ? (
            <img
              src={URL.createObjectURL(file)}
              alt="Preview"
              className="w-16 h-16 rounded-lg object-cover"
            />
          ) : file.type?.startsWith('image/') ? (
            <Image className="w-8 h-8 text-primary-500" />
          ) : (
            <FileText className="w-8 h-8 text-primary-500" />
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-surface-700 dark:text-surface-300 truncate">{file.name}</p>
            <p className="text-xs text-surface-400">{(file.size / 1024).toFixed(1)} KB</p>
          </div>
          <button onClick={removeFile} className="p-1.5 rounded-lg hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors">
            <X className="w-4 h-4 text-surface-500" />
          </button>
        </div>
      )}
    </div>
  );
}
