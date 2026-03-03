import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, FileText, Image, Trash2, Download } from 'lucide-react'
import DocumentUploader from '../../components/ui/DocumentUploader'
import type { UploadedDocument } from '../../types/patient'

function formatBytes(bytes: number) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function PatientDocuments() {
  const [documents, setDocuments] = useState<UploadedDocument[]>([])

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">My Documents</h1>
        <p className="text-gray-500 mt-1">Upload and manage your official medical documents</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <DocumentUploader
          value={documents}
          onChange={setDocuments}
          label="Upload Official Documents"
          hint="Medical reports, referral letters, diagnosis documents, school evaluations"
        />
      </div>

      {documents.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Upload size={18} className="text-primary-500" />
            Uploaded Documents ({documents.length})
          </h2>
          <div className="space-y-3">
            {documents.map((doc, i) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                  {doc.type === 'application/pdf' ? (
                    <FileText size={18} className="text-red-500" />
                  ) : (
                    <Image size={18} className="text-blue-500" />
                  )}
                </div>
                <div className="flex-grow min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{doc.name}</p>
                  <p className="text-xs text-gray-400">{formatBytes(doc.size)} · Uploaded {new Date(doc.uploadedAt).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                    <Download size={14} />
                  </button>
                  <button
                    onClick={() => setDocuments(documents.filter((d) => d.id !== doc.id))}
                    className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
