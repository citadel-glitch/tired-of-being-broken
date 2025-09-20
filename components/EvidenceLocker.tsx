
import React from 'react';
import type { UploadedFile, EvidenceItem } from '../types';

interface EvidenceLockerProps {
  files: UploadedFile[];
  staticEvidence: EvidenceItem[];
  onFileUpload: () => void;
  updateTranscription: (id: string, text: string) => void;
  retryTranscription: (id: string) => void;
  deleteFile: (id: string) => void;
  openModal: (file: UploadedFile) => void;
}

const TranscriptionStatusIndicator: React.FC<{ status: UploadedFile['transcriptionStatus']; onRetry: () => void }> = ({ status, onRetry }) => {
    switch (status) {
        case 'pending':
            return <div className="flex items-center text-xs text-yellow-400"><i className="fas fa-spinner fa-spin mr-2"></i> Transcribing...</div>;
        case 'success':
            return <div className="flex items-center text-xs text-green-400"><i className="fas fa-check-circle mr-2"></i> Transcribed</div>;
        case 'error':
            return (
              <div className="flex items-center text-xs text-red-400">
                <i className="fas fa-exclamation-circle mr-2"></i> Failed
                <button onClick={onRetry} className="ml-2 underline hover:text-red-300">Retry</button>
              </div>
            );
        default:
            return null;
    }
};

const EvidenceLocker: React.FC<EvidenceLockerProps> = ({ files, staticEvidence, onFileUpload, updateTranscription, retryTranscription, deleteFile, openModal }) => {
    const getFileIcon = (type: string) => {
        if (type.startsWith('video')) return 'fa-file-video';
        if (type.startsWith('audio')) return 'fa-file-audio';
        if (type.startsWith('image')) return 'fa-file-image';
        if (type.includes('pdf')) return 'fa-file-pdf';
        return 'fa-file-alt';
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-cyan-300 font-orbitron">Evidence Locker</h2>
                <button onClick={onFileUpload} className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-200 flex items-center shadow-md shadow-cyan-500/20">
                    <i className="fas fa-upload mr-2"></i>
                    Upload Files
                </button>
            </div>
            <div className="space-y-4">
                {/* Static Evidence */}
                {staticEvidence.map(item => (
                    <div key={item.id} className="bg-gray-800/50 p-4 rounded-lg border border-cyan-500/20 flex items-center justify-between transition-all hover:border-cyan-500/50">
                        <div className="flex items-center overflow-hidden">
                            <i className="fas fa-file-alt text-cyan-400 text-xl mr-4"></i>
                            <div className="overflow-hidden">
                                <p className="font-bold text-white truncate">{item.doc}</p>
                                <p className="text-xs text-gray-400 truncate">{item.relevance}</p>
                            </div>
                        </div>
                        <div className="text-xs text-gray-500 flex-shrink-0 ml-4">{item.date}</div>
                    </div>
                ))}
                {/* Dynamic Uploaded Files */}
                {files.map(file => (
                    <div key={file.id} className="bg-gray-800/50 p-4 rounded-lg border border-cyan-500/20 transition-all hover:border-cyan-500/50">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center overflow-hidden">
                                <i className={`fas ${getFileIcon(file.type)} text-cyan-400 text-xl mr-4`}></i>
                                <div className="overflow-hidden">
                                    <p className="font-bold text-white truncate">{file.name}</p>
                                    <p className="text-xs text-gray-400">{file.type}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2 flex-shrink-0 ml-4">
                                {(file.type.startsWith('video/') || file.type.startsWith('audio/')) && (
                                    <button onClick={() => openModal(file)} className="bg-blue-500/80 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-xs font-semibold">
                                        <i className="fas fa-play mr-1"></i> Play
                                    </button>
                                )}
                                <button onClick={() => deleteFile(file.id)} className="bg-red-500/80 hover:bg-red-600 text-white px-3 py-1 rounded-md text-xs font-semibold">
                                    <i className="fas fa-trash mr-1"></i> Delete
                                </button>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center">
                                <label className="text-xs font-semibold text-gray-400">Transcription / Notes</label>
                                <TranscriptionStatusIndicator status={file.transcriptionStatus} onRetry={() => retryTranscription(file.id)} />
                            </div>
                            <textarea
                                value={file.transcription}
                                onChange={(e) => updateTranscription(file.id, e.target.value)}
                                placeholder="Notes or AI transcription will appear here..."
                                className="w-full bg-gray-900/80 border border-gray-600 rounded-md p-2 mt-1 text-sm text-gray-300 focus:ring-cyan-500 focus:border-cyan-500 resize-y min-h-[80px]"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EvidenceLocker;
