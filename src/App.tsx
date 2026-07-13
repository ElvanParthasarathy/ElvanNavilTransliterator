/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Keyboard, 
  Languages, 
  Copy, 
  Trash2, 
  Info, 
  CheckCircle2, 
  Terminal,
  Zap,
  Settings2,
  ArrowRightLeft
} from "lucide-react";
import { transliterate, TransliterationMode } from "./utils/transliterate";
import { IndicTransliterate } from "@ai4bharat/indic-transliterate";
import { englishToTamil } from "./utils/englishToTamil";

export default function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);
  const [showInfo, setShowInfo] = useState(true);
  const [mode, setMode] = useState<TransliterationMode>("extended++");
  const [direction, setDirection] = useState<'ta-en' | 'en-ta'>('ta-en');

  useEffect(() => {
    // If typing English to get Tamil, the IndicTransliterate input box will magically convert the English to Tamil *inline* into the `input` state!
    // Therefore, the current `input` state actually holds the perfectly confirmed Tamil words the user selected.
    // So for both modes, we can just run our deterministic transliterator on `input` to show the English phonetics on the right side!
    if (!input.trim()) {
      setOutput("");
      return;
    }
    
    // In both modes now, the "Right Output Panel" strictly shows the deterministic English transliteration of the Tamil characters!
    setOutput(transliterate(input, mode));
  }, [input, mode, direction]);

  const handleCopy = useCallback(async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  }, [output]);

  const handleClear = () => {
    setInput("");
  };

  return (
    <div className="min-h-screen font-sans flex flex-col bg-slate-50">
      {/* Navbar */}
      <nav className="h-16 border-b bg-white flex items-center justify-between px-6 md:px-12 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
            <Languages className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-tight text-slate-900 text-lg leading-tight italic">Senthamizh</span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-semibold leading-tight">Phonetic Engine</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowInfo(!showInfo)}
            className={`p-2 rounded-lg transition-all duration-300 ${
              showInfo ? "bg-indigo-50 text-indigo-600" : "text-slate-400 hover:bg-slate-100"
            }`}
          >
            <Info className="w-5 h-5" />
          </button>
          <button className="hidden md:block px-5 py-2 bg-slate-900 text-white rounded-full text-xs font-bold shadow-md shadow-slate-200 hover:bg-slate-800 transition-all">
            Pro Features
          </button>
        </div>
      </nav>

      <main className="flex-1 flex flex-col max-w-7xl mx-auto w-full px-6 md:px-12 py-8">
        {/* Header Stats */}
        <header className="mb-10">
          <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
            <span>IPA Compliant</span>
            <span className="w-1.5 h-1.5 bg-indigo-200 rounded-full"></span>
            <span>Unicode Standard</span>
            <span className="w-1.5 h-1.5 bg-indigo-200 rounded-full"></span>
            <span className="text-indigo-500">AI4Bharat Open Source</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-4">
            Tamil Transliteration
            <button 
              onClick={() => setDirection(d => d === 'ta-en' ? 'en-ta' : 'ta-en')}
              className="ml-2 flex items-center gap-2 text-sm font-semibold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full hover:bg-indigo-100 transition-colors"
            >
              <ArrowRightLeft className="w-4 h-4" />
              {direction === 'ta-en' ? 'Tamil to English' : 'English to Tamil'}
            </button>
          </h2>
        </header>

        <section className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-px bg-slate-200 rounded-3xl overflow-hidden shadow-2xl shadow-slate-200 border border-white">
          {/* Input Section */}
          <div className="bg-white flex flex-col p-8 transition-colors">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-slate-300 rounded-full"></div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  {direction === 'ta-en' ? 'Input Tamil' : 'Input English (Tanglish)'}
                </h3>
              </div>
              <button 
                onClick={handleClear}
                disabled={!input}
                className="text-slate-300 hover:text-rose-500 transition-colors p-2 disabled:opacity-0"
                title="Clear all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            
            {direction === 'ta-en' ? (
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="செந்தமிழ்..."
                className="flex-1 w-full bg-slate-50/50 rounded-2xl p-6 text-2xl md:text-3xl text-slate-800 placeholder:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:bg-white transition-all resize-none leading-relaxed border border-transparent focus:border-indigo-100"
                spellCheck={false}
              />
            ) : (
              <IndicTransliterate
                value={input}
                onChangeText={(text) => setInput(text)}
                lang="ta"
                customApiURL={window.location.origin + "/api/xlit-api/"}
                renderComponent={(props) => (
                  <textarea
                    {...props}
                    placeholder="type tanglish here..."
                    className="flex-1 w-full h-full bg-slate-50/50 rounded-2xl p-6 text-2xl md:text-3xl text-slate-800 placeholder:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:bg-white transition-all resize-none leading-relaxed border border-transparent focus:border-indigo-100"
                    spellCheck={false}
                  />
                )}
                containerStyles={{ flex: 1, display: "flex", flexDirection: "column" }}
              />
            )}
          </div>

          {/* Output Section */}
          <div className="bg-white flex flex-col p-8 border-l border-slate-100 transition-colors">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
                  Phonetic Reference
                </h3>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
                   <div className="bg-slate-50 px-3 py-2 border-r border-slate-200 flex items-center">
                      <Settings2 className="w-3.5 h-3.5 text-slate-400" />
                   </div>
                   <select 
                     value={mode}
                     onChange={(e) => setMode(e.target.value as TransliterationMode)}
                     className="text-xs font-medium text-slate-700 bg-transparent border-none focus:ring-0 pl-3 pr-8 py-2 appearance-none cursor-pointer hover:bg-slate-50 transition-colors"
                     style={{ WebkitAppearance: 'none', MozAppearance: 'none' }}
                   >
                     <option value="extended++">Elvan Navil Engine</option>
                     <option value="mode1">Mode 1: ccha / ttha</option>
                     <option value="mode2">Mode 2: chch / thth</option>
                     <option value="simplified">Mode 3: ch / th (Simplified)</option>
                   </select>
                </div>
                <button 
                  onClick={handleCopy}
                  disabled={!output}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                    copied 
                    ? "bg-emerald-50 text-emerald-600 shadow-sm" 
                    : "bg-indigo-600 text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700 disabled:opacity-0"
                  }`}
                >
                  {copied ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex-1 bg-indigo-50/30 rounded-2xl p-8 overflow-auto border border-indigo-100/50">
              <AnimatePresence mode="wait">
                {output ? (
                  <motion.div
                    key="output-text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-2xl md:text-4xl text-slate-800 font-mono font-medium whitespace-pre-wrap word-break break-word leading-tight"
                  >
                    {output}
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-slate-300 italic flex flex-col items-center justify-center h-full text-center"
                  >
                    <Zap className="w-16 h-16 mb-4 opacity-5" />
                    <p className="text-sm font-medium uppercase tracking-widest opacity-40">Awaiting Script Input</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Rules Footer */}
        <AnimatePresence>
          {showInfo && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="mt-12 p-8 bg-white border border-slate-200 rounded-3xl shadow-sm"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8">
                <RuleItem label="Vowels (ஆ/ஓ)" desc="End variants: Ah, oh" />
                <RuleItem label="Stops (க/ச/ட)" desc="Softens in middle: ga, sa, da" />
                <RuleItem label="Stops (த/ப/ற)" desc="Softens: dha, ba, ra" />
                <RuleItem label="Geminate" desc="Hard Doubled: kka, ccha, ppa" />
                <RuleItem label="Nasal Fusions" desc="anbu(b), nandri(ndr)" />
                <RuleItem label="Grantha Rule" desc="ஜ/ஷ words: No softening" />
                <RuleItem label="Special: ற" desc="vetri(tr), kaatru(tr)" />
                <div className="col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-6 mt-4 pt-4 border-t border-slate-100 italic text-slate-500 text-xs">
                  * Note: 'English to Tamil' is fully powered by offline, privacy-first ONNX machine-learning models developed by the open-source <a href="https://ai4bharat.iitm.ac.in/" target="_blank" rel="noreferrer" className="text-indigo-600 font-semibold hover:underline">AI4Bharat (IIT Madras)</a> initiative.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="h-16 bg-white border-t flex items-center px-6 md:px-12 justify-between mt-auto">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-indigo-400 rounded-full"></div>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Engine v1.0 Production Mode</span>
        </div>
        <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-right">
          Crafted for Tamil precision
        </div>
      </footer>
    </div>
  );
}

function RuleItem({ label, desc }: { label: string; desc: string }) {
  return (
    <div className="flex flex-col gap-1 border-l-2 border-slate-100 pl-4 hover:border-indigo-400 transition-colors group">
      <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest group-hover:text-slate-600 transition-colors">{label}</h3>
      <p className="text-slate-600 text-[11px] font-medium leading-tight">{desc}</p>
    </div>
  );
}
