
import React, { useState } from 'react';
import Header from './components/Header';
import FileSelector from './components/FileSelector';
import MarkdownPreview from './components/MarkdownPreview';
import { FileContent, GenerationConfig, ReadmeStyle } from './types';
import { generateReadme } from './services/gemini';
import { TEMPLATES, ProjectTemplate } from './constants/templates';

const App: React.FC = () => {
  const [files, setFiles] = useState<FileContent[]>([]);
  const [loading, setLoading] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  
  const [config, setConfig] = useState<GenerationConfig>({
    style: ReadmeStyle.PROFESSIONAL,
    includeBadges: true,
    includeLicense: true,
    projectName: ''
  });

  const applyTemplate = (template: ProjectTemplate) => {
    setFiles(template.files);
    setConfig(prev => ({ ...prev, projectName: template.projectName }));
    setError(null);
    setGeneratedContent('');
  };

  const handleGenerate = async () => {
    if (files.length === 0) {
      setError("Please add some code first!");
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      const readme = await generateReadme(files, config);
      setGeneratedContent(readme);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const clearFiles = () => {
    setFiles([]);
    setError(null);
    setGeneratedContent('');
    setConfig(prev => ({ ...prev, projectName: '' }));
  };

  const getFileIcon = (name: string) => {
    if (name.includes('package.json')) return '📦';
    if (name.endsWith('.tsx') || name.endsWith('.jsx')) return '⚛️';
    if (name.endsWith('.ts') || name.endsWith('.js')) return '📜';
    if (name.endsWith('.py')) return '🐍';
    if (name.endsWith('.css') || name.endsWith('.scss')) return '🎨';
    return '📄';
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50">
      <Header />
      
      <main className="flex-1 flex flex-col lg:flex-row h-[calc(100vh-120px)] lg:h-[calc(100vh-64px)] overflow-hidden">
        {/* Left Panel: Control Center */}
        <div className="w-full lg:w-[420px] border-r border-zinc-200 bg-white flex flex-col overflow-auto p-6 space-y-8 shadow-[10px_0_30px_rgba(0,0,0,0.02)] z-10">
          
          {/* Templates Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] flex items-center space-x-2">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>Quick Start Templates</span>
              </h2>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  onClick={() => applyTemplate(tpl)}
                  className="flex flex-col items-center justify-center p-3.5 rounded-2xl border border-zinc-100 hover:border-indigo-200 hover:bg-indigo-50/40 transition-all group relative overflow-hidden"
                >
                  <span className="text-2xl mb-1.5 group-hover:scale-125 transition-transform duration-300">{tpl.icon}</span>
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-tight">{tpl.name.split(' ')[0]}</span>
                  <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </section>

          {/* Configuration Section */}
          <section className="space-y-5 pt-2">
            <h2 className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] flex items-center space-x-2">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Project Settings</span>
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-2 ml-1 tracking-wider">Project Name (Optional)</label>
                <input 
                  type="text" 
                  placeholder="Auto-detected from code"
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm placeholder:text-zinc-400 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
                  value={config.projectName}
                  onChange={(e) => setConfig({...config, projectName: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-2 ml-1 tracking-wider">Readme Style</label>
                  <select 
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all appearance-none cursor-pointer"
                    value={config.style}
                    onChange={(e) => setConfig({...config, style: e.target.value as ReadmeStyle})}
                  >
                    {Object.values(ReadmeStyle).map(style => (
                      <option key={style} value={style}>{style}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col justify-end space-y-2 pb-1">
                  <label className="flex items-center space-x-2 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      checked={config.includeBadges}
                      onChange={(e) => setConfig({...config, includeBadges: e.target.checked})}
                      className="w-4 h-4 rounded-md border-zinc-300 text-indigo-600 focus:ring-indigo-500/20 cursor-pointer" 
                    />
                    <span className="text-xs font-medium text-zinc-600 group-hover:text-indigo-600 transition-colors">Badges</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      checked={config.includeLicense}
                      onChange={(e) => setConfig({...config, includeLicense: e.target.checked})}
                      className="w-4 h-4 rounded-md border-zinc-300 text-indigo-600 focus:ring-indigo-500/20 cursor-pointer" 
                    />
                    <span className="text-xs font-medium text-zinc-600 group-hover:text-indigo-600 transition-colors">License Section</span>
                  </label>
                </div>
              </div>
            </div>
          </section>

          {/* Files Section */}
          <section className="flex-1 flex flex-col pt-2 min-h-0">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-zinc-900 flex items-center space-x-2">
                <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
                <span>Source Code</span>
              </h2>
              {files.length > 0 && (
                <button 
                  onClick={clearFiles}
                  className="text-[10px] font-bold text-red-500 hover:text-red-700 bg-red-50 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 uppercase tracking-widest transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Clear All
                </button>
              )}
            </div>
            
            <div className="flex-1 flex flex-col min-h-0">
              <FileSelector 
                onFilesSelected={(newFiles) => setFiles(prev => [...prev, ...newFiles])} 
                isLoading={loading}
              />

              {files.length > 0 && (
                <div className="mt-6 flex-1 overflow-auto space-y-2 pr-1 custom-scrollbar">
                  <div className="px-1 mb-2">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{files.length} Files Attached</span>
                  </div>
                  {files.map((file, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2.5 bg-zinc-50 border border-zinc-100 rounded-xl group transition-all hover:bg-zinc-100/50">
                      <div className="flex items-center space-x-3 overflow-hidden">
                        <span className="text-base grayscale group-hover:grayscale-0 transition-all">{getFileIcon(file.name)}</span>
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold text-zinc-700 truncate">{file.name}</span>
                          <span className="text-[9px] text-zinc-400 font-mono truncate">{file.path}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => removeFile(idx)}
                        className="text-zinc-300 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Action Button */}
          <div className="pt-4 mt-auto">
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-xs font-medium rounded-xl flex items-center space-x-2 animate-in fade-in slide-in-from-bottom-2">
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span>{error}</span>
              </div>
            )}
            <button
              onClick={handleGenerate}
              disabled={loading || files.length === 0}
              className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center space-x-3 transition-all
                ${loading || files.length === 0 
                  ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed' 
                  : 'bg-zinc-900 text-white hover:bg-zinc-800 active:scale-[0.98] shadow-xl shadow-zinc-200'}`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span className="uppercase tracking-widest text-xs">Generating Docs...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="uppercase tracking-widest text-xs">Analyze & Generate</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Panel: The Workspace */}
        <div className="flex-1 bg-[#fcfcfd] p-4 lg:p-10 flex flex-col h-full relative overflow-hidden">
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '40px 40px' }} />

          {!generatedContent && !loading && (
            <div className="relative h-full flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-24 h-24 rounded-3xl bg-white border border-zinc-200 shadow-sm flex items-center justify-center relative rotate-3 animate-in zoom-in duration-500">
                 <svg className="w-10 h-10 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                 </svg>
              </div>
              <div className="space-y-2 max-w-sm">
                <h3 className="text-xl font-bold text-zinc-900">Your README workspace</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  Upload your code or choose a template to start. Our AI analyzes your logic to write perfect documentation.
                </p>
              </div>
            </div>
          )}

          {loading && !generatedContent && (
            <div className="relative h-full flex flex-col items-center justify-center p-8 text-center space-y-8">
               <div className="relative">
                 <div className="w-24 h-24 border-2 border-indigo-500/10 border-t-indigo-500 rounded-full animate-spin"></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-indigo-500 animate-pulse font-mono text-xs font-bold">GEMINI</span>
                 </div>
               </div>
               <div className="space-y-2">
                 <h3 className="text-2xl font-bold text-zinc-900">Analyzing Architecture...</h3>
                 <p className="text-zinc-500 text-sm max-w-xs mx-auto">Reading imports, parsing logic, and identifying features. This takes a few seconds.</p>
               </div>
            </div>
          )}

          {generatedContent && (
            <div className="h-full flex flex-col relative z-10 animate-in fade-in slide-in-from-right-4 duration-500">
              <MarkdownPreview content={generatedContent} />
              <div className="mt-4 flex items-center justify-between text-[10px] text-zinc-400 font-medium uppercase tracking-widest px-1">
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  <span>Draft Ready</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span>Powered by Gemini 3 Pro</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e4e4e7; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #d4d4d8; }
      `}</style>
    </div>
  );
};

export default App;
