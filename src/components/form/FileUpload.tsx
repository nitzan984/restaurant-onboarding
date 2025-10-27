import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Upload, X } from 'lucide-react';
import { imageToBase64 } from '../../utils';

interface FileUploadProps {
  label: string;
  description?: string;
  value?: string;
  onChange: (base64: string | undefined) => void;
  accept?: string;
  error?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  label,
  description,
  value,
  onChange,
  accept = 'image/*',
  error,
}) => {
  const { t } = useTranslation();
  const [preview, setPreview] = useState<string | undefined>(value);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const base64 = await imageToBase64(file);
        setPreview(base64);
        onChange(base64);
      } catch (error) {
        console.error('Error converting file to base64:', error);
      }
    }
  };

  const handleRemove = () => {
    setPreview(undefined);
    onChange(undefined);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      {description && (
        <p className="text-sm text-gray-500 mb-2">{description}</p>
      )}

      <div className="mt-2">
        {preview ? (
          <div className="relative inline-block">
            <img
              src={preview}
              alt={t('common.preview')}
              className="w-32 h-32 object-cover rounded-lg border-2 border-gray-300"
            />
            <button
              type="button"
              onClick={handleRemove}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
              aria-label={t('common.removeImage')}
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleClick}
            className={`
              w-32 h-32 border-2 border-dashed rounded-lg
              flex flex-col items-center justify-center gap-2
              hover:bg-gray-50 transition-colors cursor-pointer
              ${error ? 'border-red-500' : 'border-gray-300'}
            `}
          >
            <Upload size={24} className="text-gray-400" />
            <span className="text-xs text-gray-500">
              {t('profileSetup.selectPhoto')}
            </span>
          </button>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};
