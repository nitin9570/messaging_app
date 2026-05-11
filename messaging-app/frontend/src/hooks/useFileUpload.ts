import { useState, useCallback } from 'react';
import axios from 'axios';

export const useFileUpload = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const uploadFile = useCallback(async (file: File) => {
    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/media/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
          onUploadProgress: (progressEvent) => {
            const percentage = Math.round(
              (progressEvent.loaded / (progressEvent.total || 1)) * 100
            );
            setProgress(percentage);
          },
        }
      );

      return response.data.data;
    } finally {
      setIsUploading(false);
      setProgress(0);
    }
  }, []);

  return { uploadFile, isUploading, progress };
};
