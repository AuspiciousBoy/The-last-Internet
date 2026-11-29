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
      <div className="h-full flex items-start sm:items-center justify-center bg-transparent p-4 sm:p-6 text-slate-200 overflow-y-auto">
        <div className="max-w-3xl w-full bg-[#070e1d]/95 border border-cyan-500/40 rounded-2xl p-5 sm:p-7 shadow-[0_16px_50px_rgba(0,0,0,0.7)] relative grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center my-auto">
          {/* Left: Live 3D Cryptographic Lock */}
          <div className="md:col-span-5 space-y-2">
            <VaultCore3D
              mode="mail"
              unlocked={mailLoggedIn}
              inputEnergy={emailInput.length + passInput.length}
              errorShake={errorShake}
              heightClass="h-44 sm:h-56"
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
    <div className="h-full flex flex-col md:flex-row bg-transparent text-slate-200 overflow-hidden">
      {/* Folder bar (Compact horizontal tabs on mobile, vertical sidebar on md+) */}
      <div className="w-full md:w-56 border-b md:border-b-0 md:border-r border-slate-800 bg-[#060b16]/95 flex flex-col shrink-0">
        <div className="px-3.5 py-2.5 md:p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Mail className="w-4 h-4 text-cyber-cyan" />
            <span className="font-bold text-white text-sm">MAIL<span className="text-cyber-cyan">.NET</span></span>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 border border-emerald-500/40 text-emerald-300">
            Auth OK
          </span>
        </div>

        <div className="hidden md:block p-3 text-[11px] text-slate-400 border-b border-slate-800/70">
          USER: <span className="text-cyber-cyan font-bold font-mono block truncate">{mystery.targetEmail}</span>
        </div>

        <div className="p-2 flex md:flex-col gap-1.5 md:gap-0 md:space-y-1">
          <button
            type="button"
            onClick={() => { sfx.playClick(); setActiveFolder('inbox'); setSelectedMail(mystery.webmail.folders.inbox[0]); }}
            className={`flex-1 md:flex-none md:w-full flex items-center justify-center md:justify-between px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs transition border ${
              activeFolder === 'inbox' ? 'bg-[#0e1b33] text-cyber-cyan border-cyber-cyan/70 font-semibold' : 'text-slate-400 border-slate-800/60 md:border-transparent hover:bg-slate-900'
            }`}
          >
            <span className="flex items-center">
              <Inbox className="w-3.5 h-3.5 mr-1.5" /> Inbox
            </span>
            <span className="ml-1.5 text-[10px] bg-red-500/15 border border-red-500/40 rounded px-1.5 text-red-300">2</span>
          </button>

          <button
            type="button"
            onClick={() => { sfx.playClick(); setActiveFolder('sent'); setSelectedMail(mystery.webmail.folders.sent[0]); }}
            className={`flex-1 md:flex-none md:w-full flex items-center justify-center md:justify-between px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs transition border ${
              activeFolder === 'sent' ? 'bg-[#0e1b33] text-cyber-cyan border-cyber-cyan/70 font-semibold' : 'text-slate-400 border-slate-800/60 md:border-transparent hover:bg-slate-900'
            }`}
          >
            <span className="flex items-center">
              <Send className="w-3.5 h-3.5 mr-1.5" /> Sent
            </span>
            <span className="ml-1.5 text-[10px] bg-cyan-500/15 border border-cyan-500/40 rounded px-1.5 text-cyan-300">1</span>
          </button>

          <button
            type="button"
            onClick={() => { sfx.playClick(); setActiveFolder('drafts'); setSelectedMail(mystery.webmail.folders.drafts[0]); }}
            className={`flex-1 md:flex-none md:w-full flex items-center justify-center md:justify-between px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs transition border ${
              activeFolder === 'drafts' ? 'bg-[#0e1b33] text-cyber-cyan border-cyber-cyan/70 font-semibold' : 'text-slate-400 border-slate-800/60 md:border-transparent hover:bg-slate-900'
            }`}
          >
            <span className="flex items-center">
              <FileText className="w-3.5 h-3.5 mr-1.5" /> Drafts
            </span>
            <span className="ml-1.5 text-[10px] text-slate-500">1</span>
          </button>
        </div>
      </div>

      {/* Message List Column (Horizontal strip on mobile, column on md+) */}
      <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-slate-800 bg-[#080e1c]/90 flex flex-col shrink-0">
        <div className="hidden md:block p-3 border-b border-slate-800 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
          DIR://{activeFolder} ({currentMailList.length})
        </div>
        <div className="flex md:flex-col overflow-x-auto md:overflow-y-auto p-2.5 gap-2 md:gap-0 md:space-y-2 no-scrollbar md:flex-1">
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
                className={`min-w-[205px] max-w-[240px] md:max-w-none md:min-w-0 shrink-0 p-3 rounded-xl border cursor-pointer transition ${
                  isSel
                    ? 'bg-[#0e1b33] border-cyber-cyan/70'
                    : 'bg-[#0a1222]/80 border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                  <span className="text-cyber-cyan truncate max-w-[130px] font-semibold">
                    {mail.from || mail.to}
                  </span>
                  <span className="shrink-0 ml-1">{mail.date}</span>
                </div>
                <h4 className="text-xs font-semibold text-white truncate mb-0.5">
                  {mail.subject}
                </h4>
                <p className="hidden md:line-clamp-1 text-[11px] text-slate-400">
                  {mail.body.slice(0, 80)}...
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Message Content View */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 md:p-8 flex flex-col">
        {selectedMail ? (
          <div className="max-w-3xl w-full mx-auto space-y-5">
            <div className="bg-[#0a1222]/90 border border-slate-800 rounded-xl p-4 sm:p-5">
              <h2 className="text-base sm:text-lg font-bold text-white mb-3">
                {selectedMail.subject}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400 border-t border-b border-slate-800 py-3 mb-4">
                <div className="break-all">
                  <span className="text-slate-500">From: </span>
                  <span className="text-white">{selectedMail.from || mystery.targetEmail}</span>
                </div>
                <div className="break-all">
                  <span className="text-slate-500">To: </span>
                  <span className="text-white">{selectedMail.to || mystery.targetEmail}</span>
                </div>
                <div>
                  <span className="text-slate-500">Date: </span>
                  <span className="text-white">{selectedMail.date}</span>
                </div>
                <div>
                  <span className="text-slate-500">Security: </span>
                  <span className="text-amber-400">Unencrypted Dispatch</span>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed bg-[#040812] p-3.5 sm:p-4 rounded-xl border border-slate-800/80 font-mono break-words">
                {selectedMail.body}
              </div>

              {selectedMail.id === 'mail-3' && (
                <div className="mt-5 p-4 rounded-xl bg-[#09182e] border border-cyan-500/40">
                  <h4 className="text-xs text-cyber-cyan font-bold tracking-wider mb-2 flex items-center">
                    <Key className="w-4 h-4 mr-2 text-cyber-cyan shrink-0" />
                    <span>Critical Discovery: Coordinates & Drive Key</span>
                  </h4>
                  <p className="text-xs text-slate-300 mb-3">
                    Discovered cold vault coordinates (<span className="text-amber-400 font-bold font-mono">{mystery.vault.coords}</span>) and master key (<span className="text-cyan-300 font-bold font-mono">{mystery.passphrase}</span>).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      addClue(mystery.webmail.cluesEarnedOnLogin[0], { notifyDuplicate: true });
                      addClue(mystery.webmail.cluesEarnedOnLogin[1], { notifyDuplicate: true });
                    }}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                      mystery.webmail.cluesEarnedOnLogin.every(c => discoveredClues.some(d => d.id === c.id))
                        ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                        : 'bg-cyber-cyan hover:bg-cyan-400 text-slate-950'
                    }`}
                  >
                    {mystery.webmail.cluesEarnedOnLogin.every(c => discoveredClues.some(d => d.id === c.id))
                      ? '✓ Clues in Locker'
                      : 'Log Clues to Locker'}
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
