import React, { useState, useEffect } from 'react';
import { Mail, Lock, Unlock, Inbox, Send, FileText, AlertTriangle, Key } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sfx } from '../../utils/soundFX';
import { isSelectingInside } from '../../utils/selectionGuard';
import VaultCore3D from '../visuals/VaultCore3D';

export default function MailSite() {
  const { mystery, difficulty, mailLoggedIn, setMailLoggedIn, addClue, discoveredClues, navigateTo, showToast } = useGame();
  
  const [emailInput, setEmailInput] = useState('');
  const [passInput, setPassInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [errorShake, setErrorShake] = useState(0);
  const [activeFolder, setActiveFolder] = useState('sent');
  const [selectedMail, setSelectedMail] = useState(mystery.webmail.folders.sent[0]);

  useEffect(() => {
    setActiveFolder('sent');
    setSelectedMail(mystery.webmail.folders.sent[0]);
    if (!mailLoggedIn) {
      setEmailInput('');
      setPassInput('');
      setErrorMsg('');
    }
  }, [mystery.seed, mailLoggedIn]);

  const normalizeField = (val, pattern) =>
    (val || '')
      .trim()
      .replace(/^["'`]+|["'`]+$/g, '')
      .replace(pattern, '')
      .trim();

  const handleLogin = async (e) => {
    e?.preventDefault();
    setErrorMsg('');

    const cleanEmail = normalizeField(emailInput, /^(?:email|user|username|address)\s*[:=]\s*/i);
    const cleanPass = normalizeField(passInput, /^(?:password|pass|cipher|mnemonic)\s*[:=]\s*/i);

    const validEmailLocal = cleanEmail.toLowerCase() === mystery.targetEmail.toLowerCase();
    const validPassLocal = cleanPass.toLowerCase() === mystery.targetPassword.toLowerCase();

    try {
      const res = await fetch('/api/verify-clue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'mail-login',
          seed: mystery.seed,
          difficulty: difficulty.id,
          payload: { email: cleanEmail, password: cleanPass }
        })
      });
      const data = await res.json();

      if (data.success || (validEmailLocal && validPassLocal)) {
        sfx.playAccessGranted();
        setMailLoggedIn(true);
        mystery.webmail.cluesEarnedOnLogin.forEach(c => addClue(c));
        showToast(`AUTHENTICATION GRANTED: ${mystery.engineer.name} webmail decrypted.`);
        return;
      } else {
        sfx.playAccessDenied();
        setErrorShake(s => s + 1);
        setErrorMsg(data.message || "Invalid credentials.");
      }
    } catch (err) {
      if (validEmailLocal && validPassLocal) {
        sfx.playAccessGranted();
        setMailLoggedIn(true);
        mystery.webmail.cluesEarnedOnLogin.forEach(c => addClue(c));
        showToast(`AUTHENTICATION GRANTED: ${mystery.engineer.name} webmail decrypted.`);
      } else {
        sfx.playAccessDenied();
        setErrorShake(s => s + 1);
        setErrorMsg("ACCESS DENIED: Username or Password incorrect. Check forum & news archives.");
      }
    }
  };

  const handleQuickFillCredentials = () => {
    sfx.playClick();
    setEmailInput(mystery.targetEmail);
    setPassInput(mystery.targetPassword);
  };

  if (!mailLoggedIn) {
    return (
      <div className="h-full flex items-center justify-center bg-transparent p-4 sm:p-6 text-slate-200 overflow-y-auto">
        <div className="max-w-3xl w-full bg-[#070e1d]/95 border border-cyan-500/40 rounded-2xl p-6 sm:p-7 shadow-[0_16px_50px_rgba(0,0,0,0.7)] relative grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left: Live 3D Cryptographic Lock */}
          <div className="md:col-span-5 space-y-3">
            <VaultCore3D
              mode="mail"
              unlocked={mailLoggedIn}
              inputEnergy={emailInput.length + passInput.length}
              errorShake={errorShake}
              heightClass="h-56"
            />
            <p className="text-[11px] text-center text-slate-400">
              3D Cipher Tumbler reacts live to authentication keys.
            </p>
          </div>

          {/* Right: Login Form */}
          <div className="md:col-span-7">
            <div className="mb-5">
              <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyber-cyan text-[11px] font-semibold mb-2">
                <Lock className="w-3.5 h-3.5" />
                <span>Aether Intranet Gateway</span>
              </div>
              <h2 className="text-xl font-bold text-white">
                Decrypt Engineer Webmail
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Surviving intranet node. 2FA bypassed under Directive Zero override.
              </p>
            </div>

            <form onSubmit={handleLogin} autoComplete="off" className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-cyan-300 mb-1">
                  Corporate Email Address
                </label>
                <input
                  type="text"
                  name="aether_user"
                  autoComplete="off"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="user@aether.net"
                  className="w-full bg-[#040812] border border-slate-700/80 focus:border-cyber-cyan rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-cyan-300 mb-1">
                  Access Password
                </label>
                <input
                  type="password"
                  name="aether_cipher"
                  autoComplete="new-password"
                  value={passInput}
                  onChange={(e) => setPassInput(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#040812] border border-slate-700/80 focus:border-cyber-cyan rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none font-mono"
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
                <span>Authenticate Session</span>
              </button>
            </form>

            <div className="mt-4 pt-3.5 border-t border-slate-800 text-center space-y-2">
              <p className="text-[11px] text-slate-400">
                Hint: Find the email address on{' '}
                <button
                  type="button"
                  onClick={() => navigateTo('https://forum.net/thread/404')}
                  className="text-cyber-cyan hover:underline font-mono"
                >
                  forum.net
                </button>{' '}
                &amp; password mnemonic in{' '}
                <button
                  type="button"
                  onClick={() => navigateTo('https://news.net/interview')}
                  className="text-cyber-cyan hover:underline font-mono"
                >
                  news.net
                </button>{' '}
                archives.
              </p>
              {difficulty.allowQuickFill && (
                <button
                  type="button"
                  onClick={handleQuickFillCredentials}
                  className="text-[11px] text-cyan-400 hover:text-cyan-300 underline font-mono"
                >
                  [Auto-Fill: {mystery.targetEmail}]
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentMailList = mystery.webmail.folders[activeFolder] || [];

  return (
    <div className="h-full flex flex-col md:flex-row bg-transparent text-slate-200 overflow-hidden font-mono">
      {/* Folder sidebar */}
      <div className="w-full md:w-56 border-r border-cyber-border bg-[#040812]/90 flex flex-col shrink-0">
        <div className="p-3.5 border-b border-cyber-border flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Mail className="w-4 h-4 text-cyber-cyan" />
            <span className="font-bold text-white text-xs">MAIL.NET</span>
          </div>
          <span className="px-1.5 py-0.5 text-[9px] bg-emerald-950 border border-emerald-500/50 text-emerald-400">
            AUTH_OK
          </span>
        </div>

        <div className="p-3 text-[11px] text-slate-400 border-b border-cyber-border/50">
          USER: <span className="text-cyber-cyan font-bold block truncate">{mystery.targetEmail}</span>
        </div>

        <div className="p-2 space-y-1">
          <button
            onClick={() => { sfx.playClick(); setActiveFolder('inbox'); setSelectedMail(mystery.webmail.folders.inbox[0]); }}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs transition border ${
              activeFolder === 'inbox' ? 'bg-[#0c1830] text-cyber-cyan border-cyber-cyan' : 'text-slate-400 border-transparent hover:bg-[#081020]'
            }`}
          >
            <span className="flex items-center">
              <Inbox className="w-3.5 h-3.5 mr-2" /> INBOX
            </span>
            <span className="text-[10px] bg-red-950 border border-red-500/40 px-1.5 text-red-300">2</span>
          </button>

          <button
            onClick={() => { sfx.playClick(); setActiveFolder('sent'); setSelectedMail(mystery.webmail.folders.sent[0]); }}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs transition border ${
              activeFolder === 'sent' ? 'bg-[#0c1830] text-cyber-cyan border-cyber-cyan' : 'text-slate-400 border-transparent hover:bg-[#081020]'
            }`}
          >
            <span className="flex items-center">
              <Send className="w-3.5 h-3.5 mr-2" /> SENT
            </span>
            <span className="text-[10px] bg-cyan-950 border border-cyan-500/40 px-1.5 text-cyan-300">1</span>
          </button>

          <button
            onClick={() => { sfx.playClick(); setActiveFolder('drafts'); setSelectedMail(mystery.webmail.folders.drafts[0]); }}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs transition border ${
              activeFolder === 'drafts' ? 'bg-[#0c1830] text-cyber-cyan border-cyber-cyan' : 'text-slate-400 border-transparent hover:bg-[#081020]'
            }`}
          >
            <span className="flex items-center">
              <FileText className="w-3.5 h-3.5 mr-2" /> DRAFTS
            </span>
            <span className="text-[10px] text-slate-500">1</span>
          </button>
        </div>
      </div>

      {/* Message List Column */}
      <div className="w-full md:w-80 border-r border-cyber-border bg-[#060b16]/90 flex flex-col shrink-0">
        <div className="p-3 border-b border-cyber-border text-[11px] text-slate-400 uppercase tracking-wider">
          DIR://{activeFolder} ({currentMailList.length})
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {currentMailList.map(mail => {
            const isSel = selectedMail?.id === mail.id;
            return (
              <div
                key={mail.id}
                onClick={(e) => {
                  if (isSelectingInside(e.currentTarget)) return;
                  sfx.playClick();
                  setSelectedMail(mail);
                }}
                className={`p-3 border cursor-pointer transition ${
                  isSel
                    ? 'bg-[#0c1830] border-cyber-cyan'
                    : 'bg-[#040812] border-cyber-border/70 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                  <span className="text-cyber-cyan truncate max-w-[140px] font-bold">
                    {mail.from || mail.to}
                  </span>
                  <span>{mail.date}</span>
                </div>
                <h4 className="text-xs font-semibold text-white truncate mb-1 font-sans">
                  {mail.subject}
                </h4>
                <p className="text-[11px] text-slate-400 line-clamp-1">
                  {mail.body.slice(0, 80)}...
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Message Content View */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col">
        {selectedMail ? (
          <div className="max-w-3xl w-full mx-auto space-y-5">
            <div className="bg-[#081020] border border-cyber-border p-5">
              <h2 className="text-lg font-bold text-white mb-3 font-sans">
                {selectedMail.subject}
              </h2>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-400 border-t border-b border-cyber-border/60 py-3 mb-4">
                <div>
                  <span className="text-slate-500">FROM: </span>
                  <span className="text-white">{selectedMail.from || mystery.targetEmail}</span>
                </div>
                <div>
                  <span className="text-slate-500">TO: </span>
                  <span className="text-white">{selectedMail.to || mystery.targetEmail}</span>
                </div>
                <div>
                  <span className="text-slate-500">DATE: </span>
                  <span className="text-white">{selectedMail.date}</span>
                </div>
                <div>
                  <span className="text-slate-500">SECURITY: </span>
                  <span className="text-amber-400">UNENCRYPTED_DISPATCH</span>
                </div>
              </div>

              <div className="text-xs md:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed bg-[#040812] p-4 border border-cyber-border/60 font-mono">
                {selectedMail.body}
              </div>

              {selectedMail.id === 'mail-3' && (
                <div className="mt-5 p-4 bg-[#0a182e] border border-cyber-cyan/60">
                  <h4 className="text-xs text-cyber-cyan font-bold tracking-wider mb-2 flex items-center">
                    <Key className="w-4 h-4 mr-2 text-cyber-cyan" />
                    CRITICAL_DISCOVERY: COORDINATES & DRIVE_KEY
                  </h4>
                  <p className="text-xs text-slate-300 mb-3 font-sans">
                    Discovered cold vault coordinates (<span className="text-amber-400 font-bold">{mystery.vault.coords}</span>) and master key (<span className="text-cyan-300 font-bold">{mystery.passphrase}</span>).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      addClue(mystery.webmail.cluesEarnedOnLogin[0], { notifyDuplicate: true });
                      addClue(mystery.webmail.cluesEarnedOnLogin[1], { notifyDuplicate: true });
                    }}
                    className={`px-3 py-1.5 text-xs font-bold transition ${
                      mystery.webmail.cluesEarnedOnLogin.every(c => discoveredClues.some(d => d.id === c.id))
                        ? 'bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 hover:bg-emerald-900/70'
                        : 'bg-cyber-cyan hover:bg-cyan-400 text-black'
                    }`}
                  >
                    {mystery.webmail.cluesEarnedOnLogin.every(c => discoveredClues.some(d => d.id === c.id))
                      ? '✓ CLUES IN LOCKER'
                      : 'LOG CLUES TO LOCKER'}
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-500 text-xs">
            SELECT_MESSAGE
          </div>
        )}
      </div>
    </div>
  );
}
