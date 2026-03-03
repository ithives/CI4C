import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, FileText, Trash2, AlertCircle } from 'lucide-react'
import DocumentUploader from '../../components/ui/DocumentUploader'
import type { UploadedDocument } from '../../types/patient'

export default function ProviderDocuments() {
  const [documents, setDocuments] = useState<UploadedDocument[]>([])

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Credentials & Documents</h1>
        <p className="text-gray-500 mt-1">Upload your official licenses, certifications, and credentials</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 mb-6">
        <AlertCircle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-amber-800">Official Documents Required</p>
          <p className="text-xs text-amber-700 mt-0.5">You must upload at least one official credential document to be approved and appear in the gallery. Examples: facility license, professional certification, ministry approval.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <DocumentUploader
          value={documents}
          onChange={setDocuments}
          label="Upload Credentials & Licenses"
          hint="Facility license, professional certifications, ministry approvals"
          maxFiles={5}
        />
      </div>

      {documents.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Upload size={18} className="text-accent-500" />
            Uploaded Credentials ({documents.length})
          </h2>
          <div className="space-y-3">
            {documents.map((doc, i) => (
              <motion.div key={doc.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl group hover:bg-gray-100 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                  <FileText size={18} className="text-red-500" />
                </div>
                <div className="flex-grow min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{doc.name}</p>
                  <p className="text-xs text-gray-400">Uploaded {new Date(doc.uploadedAt).toLocaleDateString()}</p>
                </div>
                <button onClick={() => setDocuments(documents.filter((d) => d.id !== doc.id))}
                  className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100">
                  <Trash2 size={14} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
