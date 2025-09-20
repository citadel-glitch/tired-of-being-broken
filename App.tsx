

import React, { useState, useRef, useCallback } from 'react';
import type { UploadedFile, TrackerData } from './types';
import { ActiveTab } from './types';
import { transcribeMedia } from './services/geminiService';
import { TRACKER_DATA } from './constants';
import Modal from './components/Modal';
import TabButton from './components/TabButton';
import Dashboard from './components/Dashboard';
import EvidenceLocker from './components/EvidenceLocker';

const App: React.FC = () => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [activeTab, setActiveTab] = useState<ActiveTab>(ActiveTab.Dashboard);
  const [modalContent, setModalContent] = useState<React.ReactNode | null>(null);
  const [trackerData, setTrackerData] = useState<TrackerData>(TRACKER_DATA);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles: File[] = Array.from(event.target.files || []);
    const newFiles: UploadedFile[] = uploadedFiles.map(file => ({
      id: `${file.name}-${Date.now()}`,
      file,
      name: file.name,
      type: file.type,
      url: URL.createObjectURL(file),
      transcription: '',
      transcriptionStatus: 'idle',
    }));

    setFiles(prevFiles => [...prevFiles, ...newFiles]);

    newFiles.forEach(newFile => {
      if (newFile.type.startsWith('audio/') || newFile.type.startsWith('video/')) {
        handleTranscription(newFile.id);
      }
    });
  };

  const handleTranscription = useCallback(async (fileId: string) => {
    // A more robust way to handle async state updates.
    // We find the file from the *current* files state inside an async function.
    const findAndTranscribe = async () => {
        const fileToTranscribe = files.find(f => f.id === fileId) || 
                                 (await new Promise<UploadedFile | undefined>(resolve => 
                                     setFiles(currentFiles => {
                                         resolve(currentFiles.find(f => f.id === fileId));
                                         return currentFiles;
                                     })
                                 ));

        if (!fileToTranscribe) return;

        setFiles(prev => prev.map(f => f.id === fileId ? { ...f, transcriptionStatus: 'pending' } : f));
        try {
            const transcription = await transcribeMedia(fileToTranscribe.file);
            setFiles(prev => prev.map(f => f.id === fileId ? { ...f, transcription, transcriptionStatus: 'success' } : f));
        } catch (error) {
            console.error("Transcription failed:", error);
            setFiles(prev => prev.map(f => f.id === fileId ? { ...f, transcription: 'AI transcription failed.', transcriptionStatus: 'error' } : f));
        }
    };

    findAndTranscribe();
}, [files]);


  const updateTranscription = (id: string, text: string) => {
    setFiles(files.map(f => (f.id === id ? { ...f, transcription: text } : f)));
  };

  const deleteFile = (id: string) => {
    const fileToDelete = files.find(f => f.id === id);
    if(fileToDelete) {
        URL.revokeObjectURL(fileToDelete.url);
    }
    setFiles(files.filter(f => f.id !== id));
  };

  const openModal = (file: UploadedFile) => {
    if (file.url && (file.type.startsWith('video/') || file.type.startsWith('audio/'))) {
      setModalContent(
        <div className="p-4">
          <h3 className="text-lg font-bold text-white mb-4">{file.name}</h3>
          {file.type.startsWith('video/') ? (
            <video src={file.url} controls className="w-full rounded-md max-h-[60vh]" />
          ) : (
            <audio src={file.url} controls className="w-full" />
          )}
        </div>
      );
    } else {
      setModalContent(
        <div className="p-4">
          <h3 className="text-lg font-bold text-white mb-4">{file.name}</h3>
          <p className="text-gray-400">Preview for this file type is not available.</p>
        </div>
      );
    }
  };

  const handleToggleAction = (actionId: number) => {
    setTrackerData(prevData => ({
      ...prevData,
      legalPlan: {
        ...prevData.legalPlan,
        actions: prevData.legalPlan.actions.map(action => 
          action.id === actionId ? { ...action, completed: !action.completed } : action
        ),
      },
    }));
  };

  const handleAddAction = (title: string) => {
    if (!title.trim()) return;
    const newAction = {
      id: Date.now(),
      title,
      contacts: [],
      script: '',
      completed: false,
      isCustom: true,
    };
    setTrackerData(prevData => ({
      ...prevData,
      legalPlan: {
        ...prevData.legalPlan,
        actions: [...prevData.legalPlan.actions, newAction],
      },
    }));
  };

  const handleDeleteAction = (actionId: number) => {
    setTrackerData(prevData => ({
      ...prevData,
      legalPlan: {
        ...prevData.legalPlan,
        actions: prevData.legalPlan.actions.filter(action => action.id !== actionId),
      },
    }));
  };
  
  const renderTabContent = () => {
    switch (activeTab) {
      case ActiveTab.Dashboard:
        return <Dashboard 
                  data={trackerData}
                  onToggleAction={handleToggleAction}
                  onAddAction={handleAddAction}
                  onDeleteAction={handleDeleteAction}
                />;
      case ActiveTab.EvidenceLocker:
        return <EvidenceLocker 
                  files={files} 
                  staticEvidence={trackerData.evidence}
                  onFileUpload={() => fileInputRef.current?.click()}
                  updateTranscription={updateTranscription}
                  retryTranscription={handleTranscription}
                  deleteFile={deleteFile}
                  openModal={openModal}
                />;
      default:
        return <Dashboard 
                  data={trackerData}
                  onToggleAction={handleToggleAction}
                  onAddAction={handleAddAction}
                  onDeleteAction={handleDeleteAction}
                />;
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen font-roboto antialiased">
      <div className="flex h-screen">
        <aside className="w-64 bg-gray-900/80 backdrop-blur-md border-r border-gray-800 p-4 flex flex-col sticky top-0">
          <h1 className="text-3xl font-orbitron text-cyan-300 font-bold mb-8 text-center">THE CITADEL</h1>
          <nav className="flex flex-col space-y-2">
            <TabButton icon="fa-th-large" label="Dashboard" name={ActiveTab.Dashboard} activeTab={activeTab} onClick={setActiveTab} />
            <TabButton icon="fa-folder-open" label="Evidence Locker" name={ActiveTab.EvidenceLocker} activeTab={activeTab} onClick={setActiveTab} />
          </nav>
        </aside>

        <main className="flex-1 p-8 overflow-y-auto">
          {renderTabContent()}
        </main>
      </div>

      <input type="file" multiple ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="audio/*,video/*,image/*,.pdf,.doc,.docx,.txt" />
      {modalContent && <Modal onClose={() => setModalContent(null)}>{modalContent}</Modal>}
    </div>
  );
};

export default App;