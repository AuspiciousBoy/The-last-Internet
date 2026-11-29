import React, { useState, useEffect } from 'react';
import { HardDrive, Lock, Unlock, FileText, AlertTriangle, Key, Award, ShieldAlert } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sfx } from '../../utils/soundFX';
import { isSelectingInside } from '../../utils/selectionGuard';
import VaultCore3D from '../visuals/VaultCore3D';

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
  const { mystery, difficulty, driveUnlocked, setDriveUnlocked, discoveredClues, setIsVictoryModalOpen, isCaseSolved, setIsCaseSolved, navigateTo, showToast } = useGame();
  const [passphraseInput, setPassphraseInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [errorShake, setErrorShake] = useState(0);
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
        setErrorShake(s => s + 1);
        setErrorMsg(data.message || "Invalid passphrase.");
      }
    } catch (err) {
      if (isLocalMatch) {
        sfx.playAccessGranted();
        setDriveUnlocked(true);
        showToast("VAULT DECRYPTED: Cold Storage archive unlocked.");
      } else {
        sfx.playAccessDenied();
        setErrorShake(s => s + 1);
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
        setErrorShake(s => s + 1);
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
        setErrorShake(s => s + 1);
      }
    }
  };

  if (!driveUnlocked) {
    return (
      <div className="h-full flex items-start sm:items-center justify-center bg-transparent p-4 sm:p-6 text-slate-200 overflow-y-auto">
        <div className="max-w-3xl w-full bg-[#070e1d]/95 border border-amber-500/40 rounded-2xl p-5 sm:p-7 shadow-[0_16px_50px_rgba(0,0,0,0.7)] relative grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center my-auto">
          {/* Left: Live 3D Tesseract Vault Lock */}
          <div className="md:col-span-5 space-y-2">
            <VaultCore3D
              mode="vault"
              unlocked={driveUnlocked}
              inputEnergy={passphraseInput.length}
              errorShake={errorShake}
              solved={isCaseSolved}
              heightClass="h-44 sm:h-56"
            />
            <p className="text-[11px] text-center text-slate-400">
              3D Cold Vault Tesseract responds live to passphrase entry.
            </p>
          </div>

          {/* Right: Vault Unlock Form */}
          <div className="md:col-span-7">
            <div className="mb-5">
              <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-semibold mb-2">
                <Lock className="w-3.5 h-3.5" />
                <span>Cold Storage Vault</span>
              </div>
              <h2 className="text-xl font-bold text-white">
                Decrypt Quarantine Archive
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Encrypted quarantine vault. Master AES-4096 Passphrase required.
              </p>
            </div>

            <form onSubmit={handleUnlockDrive} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-cyan-300 mb-1">
                  Master Passphrase
                </label>
                <input
                  type="text"
                  value={passphraseInput}
                  onChange={(e) => setPassphraseInput(e.target.value)}
                  placeholder="e.g. OMEGA-****"
                  className="w-full bg-[#040812] border border-slate-700/80 focus:border-cyber-cyan rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none uppercase tracking-wider font-mono"
                />
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/50 text-xs text-red-300 flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-cyber-cyan hover:bg-cyan-400 text-slate-950 font-bold py-2.5 rounded-xl text-xs transition flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(6,182,212,0.25)]"
              >
                <Unlock className="w-4 h-4" />
                <span>Decrypt Cold Vault</span>
              </button>
            </form>

            {difficulty.allowQuickFill || discoveredPassClue ? (
              <div className="mt-4 pt-3.5 border-t border-slate-800 text-center">
                <p className="text-[11px] text-slate-400 mb-2">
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
                  className="text-[11px] text-cyan-400 hover:text-cyan-300 underline font-mono"
                >
                  {discoveredPassClue && !difficulty.allowQuickFill
                    ? `[Fill Discovered Passphrase: ${mystery.passphrase}]`
                    : `[Auto-Fill: ${mystery.passphrase}]`}
                </button>
              </div>
            ) : (
              <div className="mt-4 pt-3.5 border-t border-slate-800 text-center text-[11px] text-amber-400/90">
                {difficulty.id.toUpperCase()} Mode: Find the passphrase in{' '}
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
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col md:flex-row bg-transparent text-slate-200 overflow-hidden">
      {/* Sidebar (Horizontal scrollable file cards on mobile, sidebar + 3D Core on md+) */}
      <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-slate-800 bg-[#060b16]/95 flex flex-col shrink-0">
        <div className="px-3.5 py-2.5 md:p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <HardDrive className="w-4 h-4 text-cyber-cyan" />
            <span className="font-bold text-white text-sm">DRIVE<span className="text-cyber-cyan">.NET</span></span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 border border-emerald-500/40 text-emerald-300">
            Unlocked
          </span>
        </div>

        {/* Live 3D Decrypted Vault Core Widget (Desktop/Tablet sidebar) */}
        <div className="hidden md:block p-3 border-b border-slate-800/80">
          <VaultCore3D
            mode="vault"
            unlocked={true}
            inputEnergy={0}
            errorShake={errorShake}
            solved={isCaseSolved}
            heightClass="h-36"
          />
        </div>

        <div className="hidden md:block px-3.5 py-2 text-[11px] font-mono text-slate-400 border-b border-slate-800/70">
          MOUNT: <span className="text-cyber-cyan font-bold">/quarantine/archive</span>
        </div>

        <div className="flex md:flex-col overflow-x-auto md:overflow-y-auto p-2.5 gap-2 md:gap-0 md:space-y-2 no-scrollbar md:flex-1">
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
                className={`min-w-[195px] max-w-[230px] md:max-w-none md:min-w-0 shrink-0 p-3 rounded-xl border cursor-pointer transition ${
                  isSel
                    ? isTarget ? 'bg-[#1a180d] border-amber-400' : 'bg-[#0e1b33] border-cyber-cyan/70'
                    : 'bg-[#0a1222]/80 border-slate-800 hover:border-slate-600'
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
      <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 md:p-8 flex flex-col">
        <div className="max-w-4xl w-full mx-auto space-y-5 sm:space-y-6">
          <div className="bg-[#0a1222]/90 border border-slate-800 rounded-xl p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 mb-3 border-b border-slate-800 pb-3">
              <div className="min-w-0">
                <span className="text-[10px] text-cyber-cyan font-mono uppercase tracking-wider block">
                  FILE_INSPECTOR // {selectedFile.type}
                </span>
                <h2 className="text-sm sm:text-base font-bold text-white truncate">
                  {selectedFile.id === mystery.dossierKey ? selectedFile.decryptedName : selectedFile.name}
                </h2>
              </div>
              <span className="text-xs text-slate-400 shrink-0">{selectedFile.size}</span>
            </div>

            <div className="bg-[#040812] border border-slate-800/80 rounded-xl p-3.5 sm:p-4 text-xs sm:text-sm text-slate-300 whitespace-pre-wrap leading-relaxed font-mono break-words">
              {selectedFile.content}
            </div>
          </div>

          {selectedFile.id === mystery.dossierKey && (
            <div className="bg-[#0a1326] border border-amber-500/60 rounded-xl p-4 sm:p-6 relative">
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
