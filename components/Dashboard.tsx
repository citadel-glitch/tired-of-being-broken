
import React, { useState } from 'react';
import type { TrackerData } from '../types';
import Card from './Card';

interface DashboardProps {
  data: TrackerData;
  onToggleAction: (actionId: number) => void;
  onAddAction: (title: string) => void;
  onDeleteAction: (actionId: number) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ data, onToggleAction, onAddAction, onDeleteAction }) => {
  const [newActionTitle, setNewActionTitle] = useState('');

  const handleAddClick = () => {
    onAddAction(newActionTitle);
    setNewActionTitle('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="lg:col-span-2">
        <Card title="Impact Statement" icon="fa-bullhorn">
          <p className="whitespace-pre-wrap leading-relaxed">{data.impactStatement}</p>
        </Card>
      </div>
      <Card title="Critical Context" icon="fa-exclamation-triangle">
        <ul className="space-y-3">
          {data.criticalContext.map(item => (
            <li key={item.title}>
              <strong className="text-cyan-400 block">{item.title}:</strong>
              <span className="text-gray-300">{item.content}</span>
            </li>
          ))}
        </ul>
      </Card>
      <Card title="Health Crisis" icon="fa-heartbeat">
        <strong className="text-cyan-400 block">Primary Diagnoses:</strong>
        <p className="mb-3">{data.healthCrisis.diagnoses}</p>
        <strong className="text-cyan-400 block">Acute Trauma-Induced Disability:</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          {data.healthCrisis.symptoms.map((symptom, i) => <li key={i}>{symptom}</li>)}
        </ul>
      </Card>
      <div className="lg:col-span-2">
        <Card title="Advocate Action Hub" icon="fa-gavel">
          <div className="mb-6">
            <p><strong className="text-cyan-400">File Number:</strong> {data.legalPlan.fileNumber}</p>
            <p><strong className="text-cyan-400">Hearing Date:</strong> {data.legalPlan.hearingDate}</p>
          </div>
          <div className="space-y-4">
            {data.legalPlan.actions.map(action => (
              <div key={action.id} className={`p-4 rounded-md transition-all duration-300 ${action.completed ? 'bg-gray-700/30' : 'bg-gray-700/50'}`}>
                <div className="flex items-start">
                  <input
                    type="checkbox"
                    checked={action.completed}
                    onChange={() => onToggleAction(action.id)}
                    className="mt-1 h-5 w-5 rounded bg-gray-800 border-gray-600 text-cyan-500 focus:ring-cyan-600 cursor-pointer"
                    aria-labelledby={`action-title-${action.id}`}
                  />
                  <div className="ml-4 flex-1">
                    <div className="flex justify-between items-center">
                      <label htmlFor={`action-title-${action.id}`} className={`font-bold text-base transition-all ${action.completed ? 'line-through text-gray-400' : 'text-cyan-400'}`}>
                        {action.title}
                      </label>
                      {action.isCustom && (
                        <button onClick={() => onDeleteAction(action.id)} className="text-gray-500 hover:text-red-400 transition-colors text-xs">
                          <i className="fas fa-trash"></i>
                        </button>
                      )}
                    </div>
                    {!action.isCustom && (
                      <div className="mt-3">
                        <p className="mb-2 text-sm"><strong className="text-gray-300">Contacts:</strong></p>
                        <ul className="list-disc list-inside mb-3 text-sm text-gray-300">
                          {action.contacts.map((c, i) => <li key={i}>{c}</li>)}
                        </ul>
                        <p className="mb-2 text-sm"><strong className="text-gray-300">Your Script:</strong></p>
                        <p className="italic text-gray-400 bg-gray-900/50 p-3 rounded text-sm">{action.script}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-cyan-500/20">
            <h3 className="text-base font-bold text-cyan-400 mb-2">Add New Action</h3>
            <div className="flex space-x-2">
              <input
                type="text"
                value={newActionTitle}
                onChange={(e) => setNewActionTitle(e.target.value)}
                placeholder="e.g., File court paperwork"
                className="flex-1 bg-gray-900/80 border border-gray-600 rounded-md p-2 text-sm text-gray-300 focus:ring-cyan-500 focus:border-cyan-500"
                onKeyDown={(e) => e.key === 'Enter' && handleAddClick()}
              />
              <button onClick={handleAddClick} className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-200">
                Add
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;