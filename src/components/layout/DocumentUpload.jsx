import { useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import { useTranslation } from "../../context/TranslationContext.jsx";

const allowedExtensions = new Set(["pdf", "doc", "docx", "txt", "csv"]);
const maxFileSize = 10 * 1024 * 1024;

export default function DocumentUpload({ onNotify }) {
  const [documents, setDocuments] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();

  function addDocuments(event) {
    const selectedFiles = Array.from(event.currentTarget.files ?? []);
    const validFiles = [];
    let error = "";

    for (const file of selectedFiles) {
      const extension = file.name.split(".").pop()?.toLowerCase();
      if (!extension || !allowedExtensions.has(extension)) {
        error = t("unsupportedDocument");
      } else if (file.size > maxFileSize) {
        error = t("documentTooLarge");
      } else {
        validFiles.push(file);
      }
    }

    if (validFiles.length) {
      setDocuments((current) => [
        ...current,
        ...validFiles.filter((file) => !current.some((document) => document.name === file.name)),
      ]);
    }
    if (error) onNotify(error);
    event.currentTarget.value = "";
  }

  function removeDocument(name) {
    setDocuments((current) => current.filter((file) => file.name !== name));
  }

  return (
    <div className="document-upload">
      <button className="secondary-button document-upload-button" type="button" data-testid="upload-document-toggle" aria-expanded={isOpen} aria-label={t("uploadDocument")} onClick={() => setIsOpen((open) => !open)}>
        <Upload size={14} /> {t("uploadDocument")}
      </button>
      {isOpen && (
        <section className="document-upload-menu" aria-label="Document upload">
          <div className="document-upload-copy">
            <strong>{t("uploadDocument")}</strong>
            <small>{t("documentHint")}</small>
          </div>
          <input
            className="document-file-input"
            data-testid="document-file-input"
            type="file"
            accept=".pdf,.doc,.docx,.txt,.csv"
            multiple
            onChange={addDocuments}
            aria-label={t("uploadDocument")}
          />
          <ul className="document-list" aria-label="Uploaded documents" aria-live="polite">
            {documents.length === 0 && <li className="document-empty">{t("noDocuments")}</li>}
            {documents.map((file) => (
              <li key={`${file.name}-${file.lastModified}`}>
                <FileText size={14} />
                <span>{file.name}</span>
                <button type="button" aria-label={`Remove ${file.name}`} onClick={() => removeDocument(file.name)}><X size={13} /></button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
