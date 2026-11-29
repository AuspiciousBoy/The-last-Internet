import React, { useState, useEffect } from 'react';
import { HardDrive, Lock, Unlock, FileText, AlertTriangle, Key, Award, ShieldAlert } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sfx } from '../../utils/soundFX';
import { isSelectingInside } from '../../utils/selectionGuard';

function normalizePassphrase(raw) {
  if (!raw) return '';
  return raw
    .trim()
    .replace(/^["'`]+|["'`]+$/g, '')
    .replace(/^(?:drive\s+)?(?:master\s+)?(?:passphrase|password|key)\s*[:=]\s*/i, '')
    .trim()
    .replace(/\s+/g, '-')
    .toUpperCase();
}

export default function DriveSite() {
  const { mystery, difficulty, driveUnlocked, setDriveUnlocked, discoveredClues, setIsVictoryModalOpen, setIsCaseSolved, navigateTo, showToast } = useGame();
  const [passphraseInput, setPassphraseInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedFile, setSelectedFile] = useState(mystery.driveData.files[0]);
  const [selectedHypothesis, setSelectedHypothesis] = useState(null);
  const [hypothesisResult, setHypothesisResult] = useState(null);

  const discoveredPassClue = discoveredClues.find(c => c.id === 'clue_drive_pass');

  useEffect(() => {
    setSelectedFile(mystery.driveData.files[0]);
    if (!driveUnlocked) {
      setPassphraseInput('');
      setErrorMsg('');
      setSelectedHypothesis(null);
      setHypothesisResult(null);
    }
  }, [mystery.seed, driveUnlocked]);

  const handleUnlockDrive = async (e) => {
    e?.preventDefault();
    setErrorMsg('');

    const normalizedPass = normalizePassphrase(passphraseInput);
    const isLocalMatch = normalizedPass === mystery.passphrase;

    try {
      const res = await fetch('/api/verify-clue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'drive-unlock',
          seed: mystery.seed,
          difficulty: difficulty.id,
          payload: { passphrase: normalizedPass }
        })
      });
      const data = await res.json();

      if (data.success || isLocalMatch) {
        sfx.playAccessGranted();
        setDriveUnlocked(true);
        showToast("VAULT DECRYPTED: Cold Storage archive unlocked.");
        return;
      } else {
        sfx.playAccessDenied();
        setErrorMsg(data.message || "Invalid passphrase.");
      }
    } catch (err) {
      if (isLocalMatch) {
        sfx.playAccessGranted();
        setDriveUnlocked(true);
        showToast("VAULT DECRYPTED: Cold Storage archive unlocked.");
      } else {
        sfx.playAccessDenied();
        setErrorMsg("ACCESS FORBIDDEN: Passphrase incorrect. Reference architect's urgent sent mail.");
      }
    }
  };

  const handleQuickFillPassphrase = () => {
    sfx.playClick();
    setPassphraseInput(mystery.passphrase);
  };

  const handleSubmitHypothesis = async () => {
    if (!selectedHypothesis) return;
    sfx.playClick();

    try {
      const res = await fetch('/api/verify-clue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'submit-hypothesis',
          seed: mystery.seed,
          difficulty: difficulty.id,
          payload: { hypothesisId: selectedHypothesis }
        })
      });
      const data = await res.json();
      setHypothesisResult(data);

      if (data.isVictory) {
        setIsCaseSolved(true);
        setIsVictoryModalOpen(true);
      } else {
        sfx.playAccessDenied();
      }
    } catch (err) {
      const match = mystery.hypotheses.find(h => h.id === selectedHypothesis);
      setHypothesisResult({
        success: match.correct,
        isVictory: match.correct,
        feedback: match.feedback
      });
      if (match.correct) {
        setIsCaseSolved(true);
        setIsVictoryModalOpen(true);
      } else {
        sfx.playAccessDenied();
      }
    }
  };

  if (!driveUnlocked) {
    return (
      <div className="h-full flex items-center justify-center bg-transparent p-6 text-slate-200 font-mono">
        <div className="max-w-md w-full bg-[#060b16] border-2 border-red-500/60 p-7 shadow-2xl relative">
          <div className="h-1 w-full hazard-stripes mb-5" />
          
          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-red-950/60 border border-red-500/60 flex items-center justify-center mx-auto mb-3 text-red-400">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-white tracking-widest uppercase">
              COLD_STORAGE_DRIVE
            </h2>
            <p className="text-xs text-slate-400 mt-1 font-sans">
              Encrypted quarantine vault. Master AES-4096 Passphrase required.
            </p>
          </div>

          <form onSubmit={handleUnlockDrive} className="space-y-4">
            <div>
              <label className="block text-[11px] text-cyber-cyan mb-1">
                ENTER_MASTER_PASSPHRASE
              </label>
              <input
                type="text"
                value={passphraseInput}
                onChange={(e) => setPassphraseInput(e.target.value)}
                placeholder="e.g. OMEGA-****"
                className="w-full bg-[#03060c] border border-cyber-border focus:border-cyber-cyan px-3.5 py-2.5 text-xs text-white focus:outline-none uppercase tracking-wider"
              />
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-950/70 border border-red-500 text-xs text-red-300 flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-cyber-cyan hover:bg-cyan-400 text-black font-bold py-2.5 text-xs transition tracking-widest flex items-center justify-center space-x-2"
            >
              <Unlock className="w-4 h-4" />
              <span>DECRYPT_COLD_VAULT</span>
            </button>
          </form>

          {difficulty.allowQuickFill || discoveredPassClue ? (
            <div className="mt-5 pt-4 border-t border-cyber-border text-center">
              <p className="text-[11px] text-slate-400 mb-2 font-sans">
                Hint: Discovered in sent dispatch on{' '}
                <button
                  type="button"
                  onClick={() => navigateTo('https://mail.net')}
                  className="text-cyber-cyan hover:underline font-mono"
                >
                  mail.net
                </button>
              </p>
              <button
                type="button"
                onClick={handleQuickFillPassphrase}
                className="text-[10px] text-cyan-400 hover:text-cyan-300 underline tracking-wide"
              >
                {discoveredPassClue && !difficulty.allowQuickFill
                  ? `[FILL DISCOVERED PASSPHRASE: ${mystery.passphrase}]`
                  : `[AUTO-FILL: ${mystery.passphrase}]`}
              </button>
            </div>
          ) : (
            <div className="mt-5 pt-4 border-t border-cyber-border text-center text-[10px] text-amber-400/90">
              {difficulty.id.toUpperCase()} MODE: Find the passphrase in{' '}
              <button
                type="button"
                onClick={() => navigateTo('https://mail.net')}
                className="text-cyber-cyan hover:underline font-mono"
              >
                mail.net
              </button>{' '}
              sent dispatch.
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col md:flex-row bg-transparent text-slate-200 overflow-hidden font-mono">
      {/* Sidebar */}
      <div className="w-full md:w-80 border-r border-cyber-border bg-[#040812]/90 flex flex-col shrink-0">
        <div className="p-3.5 border-b border-cyber-border flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <HardDrive className="w-4 h-4 text-cyber-cyan" />
            <span className="font-bold text-white text-xs">DRIVE<span className="text-cyber-cyan">.NET</span></span>
          </div>
          <span className="px-2 py-0.5 text-[9px] bg-emerald-950 border border-emerald-500/50 text-emerald-400">
            UNLOCKED
          </span>
        </div>

        <div className="p-3 text-[11px] text-slate-400 border-b border-cyber-border/50">
          MOUNT: <span className="text-cyber-cyan font-bold">/quarantine/archive</span>
        </div>

        <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
          {mystery.driveData.files.map(f => {
            const isSel = selectedFile?.id === f.id;
            const isTarget = f.id === mystery.dossierKey;
            return (
              <div
                key={f.id}
                onClick={(e) => {
                  if (isSelectingInside(e.currentTarget)) return;
                  sfx.playClick();
                  setSelectedFile(f);
                }}
                className={`p-3 border cursor-pointer transition ${
                  isSel
                    ? isTarget ? 'bg-[#1a180d] border-amber-400' : 'bg-[#0c1830] border-cyber-cyan'
                    : 'bg-[#060b16] border-cyber-border/70 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                  <span className="flex items-center">
                    {f.type === 'dossier' ? (
                      <Key className="w-3.5 h-3.5 mr-1 text-amber-400" />
                    ) : (
                      <FileText className="w-3.5 h-3.5 mr-1 text-cyber-cyan" />
                    )}
                    {f.type.toUpperCase()}
                  </span>
                  <span>{f.size}</span>
                </div>
                <div className={`text-xs font-bold truncate ${isTarget ? 'text-amber-300' : 'text-white'}`}>
                  {f.name}
                </div>
                <div className="text-[10px] text-slate-500 mt-1">{f.date}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main File Viewer & Case Conclusion Portal */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col">
        <div className="max-w-4xl w-full mx-auto space-y-6">
          <div className="bg-[#081020] border border-cyber-border p-5">
            <div className="flex items-center justify-between mb-3 border-b border-cyber-border/60 pb-3">
              <div>
                <span className="text-[10px] text-cyber-cyan uppercase tracking-wider block">
                  FILE_INSPECTOR // {selectedFile.type}
                </span>
                <h2 className="text-base font-bold text-white font-sans">
                  {selectedFile.id === mystery.dossierKey ? selectedFile.decryptedName : selectedFile.name}
                </h2>
              </div>
              <span className="text-xs text-slate-400">{selectedFile.size}</span>
            </div>

            <div className="bg-[#040812] border border-cyber-border/60 p-4 text-xs md:text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
              {selectedFile.content}
            </div>
          </div>

          {selectedFile.id === mystery.dossierKey && (
            <div className="bg-[#0a1326] border-2 border-amber-500/70 p-6 relative">
              <div className="flex items-center space-x-2 text-amber-400 mb-2">
                <ShieldAlert className="w-5 h-5 animate-pulse" />
                <h3 className="text-sm font-bold tracking-wider">
                  FINAL_VERDICT: SELECT VERIFIED HYPOTHESIS
                </h3>
              </div>
              <p className="text-xs text-slate-300 mb-4 font-sans">
                Before the dying network cuts out permanently, select the verified truth to broadcast across the global historical archive.
              </p>

              <div className="space-y-2.5 mb-5">
                {mystery.hypotheses.map(hypo => {
                  const isChecked = selectedHypothesis === hypo.id;
                  return (
                    <div
                      key={hypo.id}
                      onClick={(e) => {
                        if (isSelectingInside(e.currentTarget)) return;
                        sfx.playClick();
                        setSelectedHypothesis(hypo.id);
                      }}
                      className={`p-3.5 border cursor-pointer transition ${
                        isChecked
                          ? 'bg-[#16223c] border-amber-400 text-white'
                          : 'bg-[#050914] border-cyber-border hover:border-slate-500 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        <input
                          type="radio"
                          name="hypothesis"
                          checked={isChecked}
                          onChange={() => setSelectedHypothesis(hypo.id)}
                          className="accent-amber-400"
                        />
                        <span className="text-xs font-bold text-amber-300">{hypo.title}</span>
                      </div>
                      <p className="text-xs text-slate-400 pl-5 font-sans">{hypo.description}</p>
                    </div>
                  );
                })}
              </div>

              {hypothesisResult && (
                <div className={`p-4 mb-4 text-xs border ${
                  hypothesisResult.isVictory
                    ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200'
                    : 'bg-red-950/80 border-red-500 text-red-200'
                }`}>
                  <div className="font-bold mb-1">
                    {hypothesisResult.isVictory ? "✓ CASE SOLVED - TRUTH RESTORED" : "✗ REJECTED BY LOG TELEMETRY"}
                  </div>
                  <p>{hypothesisResult.feedback}</p>
                </div>
              )}

              <button
                onClick={handleSubmitHypothesis}
                disabled={!selectedHypothesis}
                className={`w-full py-3 font-bold text-xs tracking-wider transition flex items-center justify-center space-x-2 ${
                  selectedHypothesis
                    ? 'bg-amber-400 hover:bg-amber-300 text-black'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                <Award className="w-4 h-4" />
                <span>SUBMIT_HYPOTHESIS & BROADCAST</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
