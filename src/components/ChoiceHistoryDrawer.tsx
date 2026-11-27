import React from 'react';
import { 
  X, 
  History, 
  RotateCcw, 
  Compass, 
  ArrowRight, 
  Undo2,
  CheckCircle2,
  GitCommit
} from 'lucide-react';
import { ChoiceHistoryEntry } from '../types';

interface ChoiceHistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: ChoiceHistoryEntry[];
  currentSceneTitle: string;
  onRewindToStep: (stepIndex: number) => void;
}

export const ChoiceHistoryDrawer: React.FC<ChoiceHistoryDrawerProps> = ({
  isOpen,
  onClose,
  history,
  currentSceneTitle,
  onRewindToStep,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm transition-opacity">
      {/* Click outside to close */}
      <div className="flex-1" onClick={onClose} />

      {/* Slide-over Drawer Panel */}
      <div className="relative flex h-full w-full max-w-md flex-col border-l border-purple-200 bg-white p-6 shadow-2xl sm:w-[420px]">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-purple-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
              <History className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-display-title text-base font-bold text-purple-950">
                Choice History
              </h3>
              <p className="text-xs text-purple-700/80">
                {history.length} decision{history.length === 1 ? '' : 's'} recorded
              </p>
            </div>
          </div>

          <button
            id="btn-close-history"
            onClick={onClose}
            className="rounded-xl p-1.5 text-purple-400 transition hover:bg-purple-50 hover:text-purple-800"
            title="Close Drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* History Trail List */}
        <div className="flex-1 overflow-y-auto py-5 pr-1">
          {history.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-500">
                <Compass className="h-6 w-6" />
              </div>
              <p className="mt-3 text-sm font-semibold text-purple-950">No decisions made yet</p>
              <p className="mt-1 max-w-xs text-xs text-neutral-500">
                Your choices will be logged here chronologically as you progress through the scenes.
              </p>
            </div>
          ) : (
            <div className="relative space-y-6 before:absolute before:bottom-3 before:left-3.5 before:top-3 before:w-0.5 before:bg-purple-200">
              {history.map((entry, index) => (
                <div key={index} className="relative flex items-start gap-4">
                  {/* Step Dot */}
                  <div className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-purple-300 bg-purple-100 font-mono text-[11px] font-bold text-purple-900 shadow-xs">
                    {index + 1}
                  </div>

                  {/* Step Details Box */}
                  <div className="flex-1 rounded-2xl border border-purple-200 bg-purple-50/50 p-3.5 shadow-2xs">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-purple-800">
                        {entry.sceneTitle}
                      </span>
                      {entry.impactTag && (
                        <span className="rounded-md border border-purple-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-purple-800">
                          {entry.impactTag}
                        </span>
                      )}
                    </div>

                    <div className="mt-2 text-xs font-semibold text-neutral-800">
                      <span className="text-purple-700 font-bold">Choice: </span>
                      "{entry.choiceText}"
                    </div>

                    {/* Rewind Option */}
                    <div className="mt-3 flex justify-end border-t border-purple-100 pt-2">
                      <button
                        onClick={() => {
                          onRewindToStep(index);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-600 transition hover:text-purple-900"
                        title="Revert to this decision point"
                      >
                        <Undo2 className="h-3 w-3" />
                        <span>Rewind to here</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Current Position Marker */}
              <div className="relative flex items-start gap-4">
                <div className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-purple-400 bg-purple-600 text-white shadow-xs">
                  <GitCommit className="h-3.5 w-3.5" />
                </div>
                <div className="flex-1 rounded-2xl border border-purple-200 bg-purple-100/60 p-3 text-xs">
                  <span className="font-bold text-purple-800">Current Scene:</span>
                  <div className="mt-0.5 font-bold text-purple-950">
                    {currentSceneTitle}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div className="border-t border-purple-100 pt-4 text-center">
          <p className="text-[11px] font-medium text-neutral-500">
            Click "Rewind to here" on any step to explore alternative paths.
          </p>
        </div>
      </div>
    </div>
  );
};
