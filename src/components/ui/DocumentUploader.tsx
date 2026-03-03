import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, X, FileText, Image, CheckCircle, AlertCircle } from 'lucide-react'
import { ACCEPTED_DOC_TYPES, MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_MB, MAX_FILES } from '../../lib/constants'
import type { UploadedDocument } from '../../types/patient'

interface DocumentUploaderProps {
  value: UploadedDocument[]
  onChange: (docs: UploadedDocument[]) => void
  label?: string
  hint?: string
  required?: boolean
  maxFiles?: number
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function DocumentUploader({
  value,
  onChange,
  label = 'Upload Official Documents',
  hint = 'Medical reports, diagnosis letters, referral documents',
  required = true,
  maxFiles = MAX_FILES,
}: DocumentUploaderProps) {
  const [errors, setErrors] = useState<string[]>([])

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: any[]) => {
      const newErrors: string[] = []

      rejectedFiles.forEach((rejected) => {
        rejected.errors.forEach((err: any) => {
          if (err.code === 'file-too-large') newErrors.push(`${rejected.file.name}: File exceeds ${MAX_FILE_SIZE_MB}MB limit`)
          else if (err.code === 'file-invalid-type') newErrors.push(`${rejected.file.name}: Invalid file type`)
          else if (err.code === 'too-many-files') newErrors.push(`Maximum ${maxFiles} files allowed`)
        })
      })

      setErrors(newErrors)

      if (acceptedFiles.length === 0) return

      const remaining = maxFiles - value.length
      const toAdd = acceptedFiles.slice(0, remaining)

      const newDocs: UploadedDocument[] = toAdd.map((file) => ({
        id: `doc_${Date.now()}_${Math.random().toString(36).slice(2)}`,
        name: file.name,
        size: file.size,
        type: file.type,
        previewUrl: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
        uploadedAt: new Date().toISOString(),
      }))

      onChange([...value, ...newDocs])
    },
    [value, onChange, maxFiles]
  )

  const removeDoc = (id: string) => {
    const doc = value.find((d) => d.id === id)
    if (doc?.previewUrl) URL.revokeObjectURL(doc.previewUrl)
    onChange(value.filter((d) => d.id !== id))
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_DOC_TYPES,
    maxSize: MAX_FILE_SIZE_BYTES,
    maxFiles: maxFiles - value.length,
    disabled: value.length >= maxFiles,
  })

  const isComplete = value.length > 0

  return (
    <div className="space-y-4">
      {/* Label */}
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <p className="text-xs text-gray-500">{hint}</p>
      </div>

      {/* Drop zone */}
      {value.length < maxFiles && (
        <div
          {...getRootProps()}
          className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 ${
            isDragActive
              ? 'border-primary-500 bg-primary-50 scale-[1.01]'
              : 'border-gray-300 bg-gray-50 hover:border-primary-400 hover:bg-primary-50/40'
          }`}
        >
          <input {...getInputProps()} />
          <motion.div
            animate={{ y: isDragActive ? -4 : 0 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 ${isDragActive ? 'bg-primary-100' : 'bg-gray-200'}`}>
              <Upload className={`w-7 h-7 ${isDragActive ? 'text-primary-600' : 'text-gray-400'}`} />
            </div>
            <p className="font-semibold text-gray-700 mb-1">
              {isDragActive ? 'Drop files here' : 'Drag & drop files here'}
            </p>
            <p className="text-sm text-gray-500 mb-3">or <span className="text-primary-600 font-medium">browse files</span></p>
            <div className="flex items-center justify-center gap-4 text-xs text-gray-400">
              <span>PDF, JPG, PNG</span>
              <span>•</span>
              <span>Max {MAX_FILE_SIZE_MB}MB</span>
              <span>•</span>
              <span>Up to {maxFiles} files</span>
            </div>
          </motion.div>
        </div>
      )}

      {/* Errors */}
      <AnimatePresence>
        {errors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="bg-red-50 border border-red-200 rounded-xl p-3 space-y-1"
          >
            {errors.map((err, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-red-700">
                <AlertCircle size={14} className="flex-shrink-0" />
                <span>{err}</span>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Uploaded files */}
      <AnimatePresence>
        {value.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-2"
          >
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle size={14} className="text-green-500" />
              <span className="text-xs font-medium text-green-700">{value.length} document{value.length !== 1 ? 's' : ''} uploaded</span>
            </div>
            {value.map((doc) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-3 group hover:border-primary-300 transition-colors"
              >
                {/* Icon or thumbnail */}
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {doc.previewUrl ? (
                    <img src={doc.previewUrl} alt={doc.name} className="w-full h-full object-cover" />
                  ) : doc.type === 'application/pdf' ? (
                    <FileText size={18} className="text-red-500" />
                  ) : (
                    <Image size={18} className="text-blue-500" />
                  )}
                </div>
                {/* Info */}
                <div className="flex-grow min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{doc.name}</p>
                  <p className="text-xs text-gray-400">{formatBytes(doc.size)}</p>
                </div>
                {/* Remove */}
                <button
                  onClick={() => removeDoc(doc.id)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100"
                >
                  <X size={14} />
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Required hint */}
      {required && value.length === 0 && (
        <p className="text-xs text-amber-600 flex items-center gap-1.5">
          <AlertCircle size={12} />
          At least one official document is required to proceed
        </p>
      )}

      {/* Status bar */}
      {isComplete && (
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((value.length / maxFiles) * 100, 100)}%` }}
            className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
            transition={{ duration: 0.5 }}
          />
        </div>
      )}
    </div>
  )
}
