
import React, { useState } from 'react';

interface MarkdownPreviewProps {
  content: string;
}

const MarkdownPreview: React.FC<MarkdownPreviewProps> = ({ content }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadReadme = () => {
    const element = document.createElement("a");
    const file = new Blob([content], {type: 'text/markdown'});
    element.href = URL.createObjectURL(file);
    element.download = "README.md";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (!content) return null;

  return (
    <div className="flex flex-col h-full bg-[#0d1117] rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10">
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/5 bg-[#161b22]">
        <div className="flex items-center space-x-3">
          <div className="flex space-x-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
          </div>
          <div className="h-4 w-px bg-white/10"></div>
          <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-zinc-500 font-mono">README.md</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={copyToClipboard}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center space-x-2
              ${copied ? 'bg-emerald-500/10 text-emerald-400' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}
          >
            {copied ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
            )}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          
          <button
            onClick={downloadReadme}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-all flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            <span>Download</span>
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-auto bg-[#0d1117] selection:bg-indigo-500/30">
        <div className="p-6 font-mono text-sm leading-relaxed flex">
          {/* Line Numbers Simulation */}
          <div className="pr-6 text-right select-none text-zinc-700 w-10 shrink-0 border-r border-white/5">
            {content.split('\n').map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <pre className="pl-6 text-zinc-300 whitespace-pre-wrap flex-1">
            {content.split('\n').map((line, i) => {
              // Very basic visual "syntax highlighting" for MD
              if (line.startsWith('#')) return <span key={i} className="text-indigo-400 font-bold">{line}{'\n'}</span>;
              if (line.startsWith('![')) return <span key={i} className="text-emerald-400 italic">{line}{'\n'}</span>;
              if (line.startsWith('```')) return <span key={i} className="text-amber-400">{line}{'\n'}</span>;
              return <span key={i}>{line}{'\n'}</span>;
            })}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default MarkdownPreview;
