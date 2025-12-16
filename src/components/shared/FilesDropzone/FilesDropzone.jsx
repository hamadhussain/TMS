"use client";
import { useDropzone } from "react-dropzone";
import { useEffect } from "react";
import { IconButton, MatIcon } from "@/components/ui";
import styles from "./FilesDropzone.module.css";

const formatFileBytes = (bytes) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

export const FilesDropzone = ({ files, setFiles }) => {
  const {
    getRootProps,
    getInputProps,
    isDragActive,
    isDragAccept,
    isDragReject,
  } = useDropzone({
    accept: {
      "image/*": [".jpg", ".jpeg"],
    },
    maxFiles: 6,
    onDrop: (acceptedFiles) => {
      setFiles(() => {
        acceptedFiles.map((file) => {
          return Object.assign(file, {
            preview: URL.createObjectURL(file),
          });
        });

        if (files.length === 6) return files;
        
        return [...files, ...acceptedFiles];
      });
    },
  });

  const onDeleteFile = (file) => {
    setFiles((prev) => prev.filter((f) => f !== file));
  };

  useEffect(() => {
    // Make sure to revoke the data uris to avoid memory leaks, will run on unmount
    if (files.length > 6) {
      setFiles((prev) => prev.slice(0, 6));
    }

    return () => {
      files.forEach((file) => URL.revokeObjectURL(file.preview));
    };
  }, [files]);

  return (
    <>
      <div className={styles.files_dropzone} {...getRootProps()}>
        <input {...getInputProps()} />
        <MatIcon iconName="file_upload" size="large" />
        <p>Drop files here or click to upload</p>
      </div>
      <div className={styles.files_preview}>
        {files.map((file) => (
          <div key={file.name} className={styles.file}>
            <img
              src={file.preview}
              alt={file.name}
              style={{ borderRadius: 2 }}
              width={50}
              height={50}
              // Revoke data uri after image is loaded
              onLoad={() => {
                URL.revokeObjectURL(file.preview);
              }}
            />
            <div className={styles.file_details}>
              <p className={styles.file_name}>{file.path}</p>
              <p className={styles.file_size}>{formatFileBytes(file.size)}</p>
            </div>
            <IconButton onClick={() => onDeleteFile(file)} size="small">
              <MatIcon iconName="close" />
            </IconButton>
          </div>
        ))}
      </div>
    </>
  );
};
