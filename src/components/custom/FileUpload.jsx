import React, { useRef, useState } from "react";
import {
  UploadCloud,
  FileSpreadsheet,
  FileImage,
  FileText,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const MAX_FILE_SIZE = 3 * 1024 * 1024; // 3MB

const FileUpload = ({
  label = "Drag & drop or click to upload",
  accept = ".xlsx,.xls,.csv",
  multiple = false,
  value = [],
  onChange,
  className = "",
}) => {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  const handleClick = () => inputRef.current?.click();

  const isValidFileType = (file) => {
    const types = accept.split(",").map((t) => t.trim().toLowerCase());

    return types.some((type) =>
      type.startsWith(".")
        ? file.name.toLowerCase().endsWith(type)
        : file.type === type
    );
  };

  const handleFiles = (files) => {
    const fileArray = Array.from(files);

    const validTypeFiles = fileArray.filter(isValidFileType);
    const invalidTypeFiles = fileArray.filter((f) => !isValidFileType(f));
    const tooLargeFiles = validTypeFiles.filter((f) => f.size > MAX_FILE_SIZE);

    if (invalidTypeFiles.length || tooLargeFiles.length) {
      let msg = [];
      if (invalidTypeFiles.length) {
        msg.push(
          `Invalid file type: ${invalidTypeFiles.map((f) => f.name).join(", ")}`
        );
      }
      if (tooLargeFiles.length) {
        msg.push(
          `File too large (max 3MB): ${tooLargeFiles
            .map((f) => f.name)
            .join(", ")}`
        );
      }
      setError(msg.join(" | "));
      onChange?.(multiple ? [] : null);
      return;
    }

    setError("");
    const newValue = multiple
      ? [...(Array.isArray(value) ? value : []), ...validTypeFiles]
      : validTypeFiles[0];

    onChange?.(newValue);
  };

  const handleRemove = (index) => {
    if (!multiple) onChange?.(null);
    else {
      const updated = [...value];
      updated.splice(index, 1);
      onChange?.(updated);
    }
  };

  const filesToShow = Array.isArray(value) ? value : value ? [value] : [];

  const renderFileIcon = (file) => {
    const filename =
      typeof file === "string"
        ? file.toLowerCase()
        : file.name?.toLowerCase() || "";
    const mimetype = typeof file === "string" ? "" : file.type;

    const isPdf = filename.endsWith(".pdf") || mimetype === "application/pdf";
    const isImage =
      /\.(jpe?g|png)$/i.test(filename) || mimetype.startsWith("image/");
    const isExcelOrCsv =
      /\.(xlsx|xls|csv)$/i.test(filename) ||
      mimetype ===
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
      mimetype === "application/vnd.ms-excel" ||
      mimetype === "text/csv";

    if (isPdf) return <FileText className="w-4 h-4 text-red-600" />;
    if (isImage) return <FileImage className="w-4 h-4 text-blue-600" />;
    if (isExcelOrCsv)
      return <FileSpreadsheet className="w-4 h-4 text-emerald-600" />;
    return null;
  };

  const renderFileName = (file) => {
    if (!file) return "Unnamed File";

    if (typeof file === "string") {
      return file.split("/").pop();
    }

    if (file.name) {
      return file.name;
    }

    // fallback: maybe a Blob without name
    return "Unnamed File";
  };

  return (
    <div
      onClick={handleClick}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      className={cn("flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-lg p-4 cursor-pointer transition",
        isDragging
          ? "border-primary bg-primary/5 shadow-md"
          : "border border-muted-foreground/50 bg-transparent",
        "hover:border-primary hover:bg-primary/5",
        "w-full",
        className)}
    >
      <input
        ref={inputRef}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        onChange={(e) => handleFiles(e.target.files)}
      />

      <UploadCloud className="w-6 h-6 text-primary" />

      {filesToShow?.length === 0 && (
        <p className="text-sm text-gray-700 font-medium text-center">{label}</p>
      )}

      {filesToShow.length > 0 && (
        <div className="flex flex-wrap gap-2 justify-center w-full">
          {filesToShow.map((file, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 bg-secondary border rounded-md px-2 py-1 text-[10px] max-w-full min-w-0"
            >
              {renderFileIcon(file)}
              <span className="truncate min-w-0">
                {renderFileName(file)}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(idx);
                }}
                className="text-red-500 hover:text-red-600 hover:bg-destructive/10 p-1 rounded-sm"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      {error && (
        <p className="text-xs text-red-600 text-center mt-1">{error}</p>
      )}
    </div>
  );
};

export default FileUpload;
