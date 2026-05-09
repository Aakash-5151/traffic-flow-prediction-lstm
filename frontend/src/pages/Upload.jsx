/**
 * Upload Page
 * ============
 * Upload traffic CSV datasets with drag-and-drop,
 * column validation, and data preview.
 */

import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import toast from 'react-hot-toast'
import {
  HiUpload, HiCheckCircle, HiXCircle, HiDocumentText,
  HiArrowRight, HiTable, HiDatabase
} from 'react-icons/hi'

const REQUIRED_COLS = [
  'holiday', 'temp', 'rain_1h', 'snow_1h', 'clouds_all',
  'weather_main', 'hour', 'day_of_week', 'month', 'weekend'
]

function Upload({ onUploadSuccess, uploadedFile }) {
  const navigate = useNavigate()
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadResult, setUploadResult] = useState(uploadedFile)

  const handleUpload = useCallback(async (file) => {
    if (!file) return
    if (!file.name.endsWith('.csv')) { toast.error('Please upload a CSV file.'); return }
    setIsUploading(true)
    const formData = new FormData()
    formData.append('dataset', file)
    try {
      const { data } = await axios.post('/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      if (data.success) {
        setUploadResult(data)
        onUploadSuccess(data)
        toast.success(`Uploaded! ${data.totalRows} rows loaded.`)
      } else { toast.error(data.error || 'Upload failed.') }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to upload.')
    } finally { setIsUploading(false) }
  }, [onUploadSuccess])

  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true) }
  const handleDragLeave = () => setIsDragging(false)
  const handleDrop = (e) => { e.preventDefault(); setIsDragging(false); handleUpload(e.dataTransfer.files[0]) }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Upload <span className="gradient-text">Dataset</span>
          </h1>
          <p className="text-slate-400 max-w-lg mx-auto">
            Upload your traffic CSV dataset to begin prediction analysis.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              {/* Drop Zone */}
              <div
                onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}
                className={`glass-card p-10 text-center cursor-pointer transition-all duration-300 ${isDragging ? 'border-indigo-500/50 bg-indigo-500/5 scale-[1.02]' : 'hover:border-indigo-500/30'}`}
                onClick={() => document.getElementById('file-input').click()}
              >
                {isDragging && <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 animate-pulse rounded-2xl" />}
                <div className="relative z-10">
                  <motion.div animate={isDragging ? { scale: 1.1, y: -5 } : { scale: 1, y: 0 }}
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/30">
                    <HiUpload className="text-white text-3xl" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {isDragging ? 'Drop your file here!' : 'Drag & Drop CSV File'}
                  </h3>
                  <p className="text-sm text-slate-400 mb-4">or click to browse</p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-400">
                    <HiDocumentText /> Supported: .csv up to 50MB
                  </div>
                </div>
                <input id="file-input" type="file" accept=".csv" className="hidden" onChange={(e) => handleUpload(e.target.files[0])} />
              </div>

              {/* Loading */}
              <AnimatePresence>
                {isUploading && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-4 glass-card p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                      <span className="text-sm text-slate-300">Uploading and validating...</span>
                    </div>
                    <div className="mt-3 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full" initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 2 }} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Upload Result */}
              <AnimatePresence>
                {uploadResult && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
                    <div className="glass-card p-5 mb-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-green-500/15 flex items-center justify-center">
                            <HiCheckCircle className="text-green-400 text-xl" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white">{uploadResult.fileName}</p>
                            <p className="text-xs text-slate-500">{uploadResult.totalRows?.toLocaleString()} rows • {uploadResult.columns?.length} columns</p>
                          </div>
                        </div>
                        <button onClick={() => navigate('/prediction')} className="neon-button text-sm flex items-center gap-2">
                          Predict <HiArrowRight />
                        </button>
                      </div>

                      {/* Column Validation */}
                      <div className="flex items-center gap-2 mb-3">
                        <HiDatabase className="text-slate-400" />
                        <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Column Validation</span>
                        {uploadResult.hasAllColumns
                          ? <span className="ml-auto text-xs text-green-400 flex items-center gap-1"><HiCheckCircle /> All present</span>
                          : <span className="ml-auto text-xs text-rose-400 flex items-center gap-1"><HiXCircle /> Missing columns</span>
                        }
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {REQUIRED_COLS.map((col) => {
                          const ok = uploadResult.columns?.includes(col)
                          return (
                            <span key={col} className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono ${ok ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                              {ok ? <HiCheckCircle /> : <HiXCircle />}{col}
                            </span>
                          )
                        })}
                      </div>
                    </div>

                    {/* Data Preview */}
                    {uploadResult.preview?.length > 0 && (
                      <div className="glass-card p-5 overflow-x-auto">
                        <div className="flex items-center gap-2 mb-4">
                          <HiTable className="text-indigo-400" />
                          <h3 className="text-sm font-semibold text-white">Data Preview</h3>
                          <span className="text-xs text-slate-500">(First 5 rows)</span>
                        </div>
                        <table className="w-full text-xs">
                          <thead>
                            <tr>
                              {Object.keys(uploadResult.preview[0]).map((col) => (
                                <th key={col} className="px-3 py-2 text-left text-slate-400 font-medium border-b border-white/5 whitespace-nowrap">{col}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {uploadResult.preview.map((row, i) => (
                              <tr key={i} className="hover:bg-white/[0.02]">
                                {Object.values(row).map((val, j) => (
                                  <td key={j} className="px-3 py-2 text-slate-300 border-b border-white/[0.03] whitespace-nowrap">{val}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right Column — Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="space-y-4">
            <div className="glass-card p-5">
              <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <HiDatabase className="text-indigo-400" /> Required Columns
              </h3>
              <div className="space-y-2">
                {REQUIRED_COLS.map((col) => (
                  <div key={col} className="flex items-center gap-2 text-xs text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                    <code className="font-mono">{col}</code>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 rounded-lg bg-indigo-500/5 border border-indigo-500/10">
                <p className="text-xs text-indigo-300">
                  💡 Include <code className="font-mono bg-indigo-500/10 px-1 rounded">traffic_volume</code> for actual vs predicted comparison.
                </p>
              </div>
            </div>
            <div className="glass-card p-5">
              <h3 className="text-sm font-semibold text-white mb-3">📝 Tips</h3>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>• Minimum 25 rows required</li>
                <li>• Weather: Clear, Clouds, Rain, Snow, Fog...</li>
                <li>• Hour: 0-23, Day: 0-6, Month: 1-12</li>
                <li>• Holiday & Weekend: 0 or 1</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Upload
