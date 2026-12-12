import { useEffect, useId, useRef, useState, type DragEvent } from 'react';
import { AlertCircle, FileText, Image as ImageIcon, RefreshCw, Trash2, UploadCloud } from 'lucide-react';
import { formatFileSize } from '../utilities/formatters';
import { validatePdfFile, validateScreenshotFile } from '../utilities/validation';

interface FileUploaderProps {
  mode: 'screenshot' | 'pdf';
  file: File | null;
  onFileSelect: (file: File | null) => void;
  error: string | null;
  onErrorChange: (error: string | null) => void;
}

export function FileUploader({
  mode,
  file,
  onFileSelect,
  error,
  onErrorChange,
}: FileUploaderProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  const acceptAttribute =
    mode === 'screenshot' ? '.png,.jpg,.jpeg,image/png,image/jpeg' : '.pdf,application/pdf';

  const processCandidateFile = (candidate: File | null) => {
    if (!candidate) return;
    const validationError =
      mode === 'screenshot' ? validateScreenshotFile(candidate) : validatePdfFile(candidate);

    if (validationError) {
      onErrorChange(validationError);
      return;
    }

    onErrorChange(null);
    onFileSelect(candidate);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    const dropped = event.dataTransfer.files?.[0] ?? null;
    processCandidateFile(dropped);
  };

  const openFilePicker = () => {
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.click();
    }
  };

  const handleRemove = () => {
    onFileSelect(null);
    onErrorChange(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-4">
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={acceptAttribute}
        className="sr-only"
        onChange={(e) => {
          const selected = e.target.files?.[0] ?? null;
          processCandidateFile(selected);
        }}
      />

      {!file ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`rounded-2xl border-2 border-dashed p-6 sm:p-10 text-center transition-colors ${
            isDragging
              ? 'border-[#6366F1] bg-[#EEF2FF]/70'
              : 'border-slate-300 bg-[#F8FAFC] hover:border-[#818CF8] hover:bg-[#EEF2FF]/35'
          }`}
        >
          <div className="mx-auto h-12 w-12 rounded-2xl bg-[#E0E7FF] text-[#6366F1] flex items-center justify-center">
            {mode === 'screenshot' ? (
              <ImageIcon className="h-6 w-6" aria-hidden="true" />
            ) : (
              <FileText className="h-6 w-6" aria-hidden="true" />
            )}
          </div>

          <h3 className="mt-4 text-base font-semibold text-[#1E293B]">
            {mode === 'screenshot'
              ? 'Drop your opportunity screenshot here'
              : 'Drop your opportunity PDF notice here'}
          </h3>
          <p className="mt-1.5 text-sm text-[#64748B]">
            {mode === 'screenshot'
              ? 'Supports PNG, JPG, and JPEG screenshots up to 10 MB.'
              : 'Supports official PDF circulars or offer letters up to 10 MB.'}
          </p>

          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={openFilePicker}
              className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-4 py-2.5 text-sm font-medium text-[#1E293B] shadow-xs hover:bg-[#F1F5F9] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6366F1]"
            >
              <UploadCloud className="h-4 w-4 text-[#6366F1]" aria-hidden="true" />
              <span>Browse Files</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-10 w-10 rounded-xl bg-[#E0E7FF] text-[#6366F1] flex items-center justify-center shrink-0">
                {mode === 'screenshot' ? (
                  <ImageIcon className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <FileText className="h-5 w-5" aria-hidden="true" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#1E293B] truncate">{file.name}</p>
                <p className="text-xs text-[#64748B] np-tabular">
                  {formatFileSize(file.size)} · Selected locally (not uploaded externally)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={openFilePicker}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-[#334155] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6366F1]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replace File</span>
              </button>
              <button
                type="button"
                onClick={handleRemove}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3 py-2 text-xs font-medium text-rose-700 hover:bg-rose-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6366F1]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Remove File</span>
              </button>
            </div>
          </div>

          {previewUrl && mode === 'screenshot' && (
            <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-hidden">
              <img
                src={previewUrl}
                alt={`Local preview of ${file.name}`}
                className="mx-auto max-h-80 w-auto rounded-lg object-contain"
              />
            </div>
          )}

          {previewUrl && mode === 'pdf' && (
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              <object
                data={previewUrl}
                type="application/pdf"
                className="w-full h-72 sm:h-80"
                aria-label={`Local PDF preview for ${file.name}`}
              >
                <div className="p-6 text-center text-sm text-[#64748B]">
                  Inline PDF preview is unavailable in this browser. Your PDF{' '}
                  <span className="font-medium text-[#1E293B]">{file.name}</span> is ready for
                  inspection once the analysis service is connected.
                </div>
              </object>
            </div>
          )}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
