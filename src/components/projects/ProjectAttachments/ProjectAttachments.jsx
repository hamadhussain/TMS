import { IconButton, MatIcon } from "@/components/ui";
import imgPlaceholder from "../../../../public/img-file.png";
import folderPlaceholder from "../../../../public/folder-img.png";
import zipFile from "../../../../public/zip-file.png";
import docFile from "../../../../public/doc-file.png";
import Image from "next/image";
import styles from "./ProjectAttachments.module.css";

const mockAttachments = [
  {
    id: 1,
    name: "docs",
    size: "2.5MB",
    type: "folder",
    source: folderPlaceholder,
  },
  {
    id: 2,
    name: "project-images-zip",
    size: "7MB",
    type: "zip",
    source: zipFile,
  },
  {
    id: 3,
    name: "requirements.doc",
    size: "1.1MB",
    type: "doc",
    source: docFile,
  },
];

export const ProjectAttachments = () => {
  return (
    <ul className={styles.attachments_container}>
      {mockAttachments.map((attachment) => (
        <li key={attachment.id} className={styles.file}>
          <Image
            src={attachment.source}
            alt=""
            style={{ borderRadius: 2 }}
            width={35}
            height={attachment.type === "folder" ? 35 : 40}
          />
          <div className={styles.file_details}>
            <p className={styles.file_name}>{attachment.name}</p>
            <p className={styles.file_size}>{attachment.size}</p>
          </div>
          <div className={styles.file_options}>
            <IconButton size="small">
              <MatIcon iconName="download" />
            </IconButton>
            <IconButton size="small">
              <MatIcon iconName="delete" />
            </IconButton>
          </div>
        </li>
      ))}
    </ul>
  );
};
