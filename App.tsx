
import React, { useState, useCallback } from 'react';
import { Icon } from './components/Icons';
import CodeEditor from './components/Editor';
import Terminal from './components/Terminal';
import AIPanel from './components/AIPanel';
import Preview from './components/Preview';
import { FileItem, SidebarTab } from './types';
import { INITIAL_FILES } from './constants';

const App: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>(INITIAL_FILES);
  const [activeFileId, setActiveFileId] = useState<string>(INITIAL_FILES[0].id);
  const [sidebarTab, setSidebarTab] = useState<SidebarTab>('files');
  const [terminalVisible, setTerminalVisible] = useState(true);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);

  const activeFile = files.find(f => f.id === activeFileId) || files[0];

  const handleFileChange = useCallback((value: string | undefined) => {
    if (value === undefined) return;
    setFiles(prev => prev.map(f => f.id === activeFileId ? { ...f, content: value } : f));
  }, [activeFileId]);

  const openFile = (id: string) => {
    setFiles(prev => prev.map(f => f.id === id ? { ...f, isOpen: true } : f));
    setActiveFileId(id);
  };

  const closeFile = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setFiles(prev => prev.map(f => f.id === id ? { ...f, isOpen: false } : f));
    if (activeFileId === id) {
      const remaining = files.filter(f => f.isOpen && f.id !== id);
      if (remaining.length > 0) {
        setActiveFileId(remaining[0].id);
      }
    }
  };

  const applyAICode = (code: string) => {
    handleFileChange(code);
  };

  return (
    <div className="flex h-screen w-screen bg-[#0a0a0a] text-slate-300 overflow-hidden font-sans select-none flex-col">
      
      {/* Windows Style Title Bar */}
      <div className="h-8 bg-[#000000] border-b border-white/5 flex items-center justify-between px-3 shrink-0 z-50">
        <div className="flex items-center space-x-3 w-1/3">
          <div className="bg-blue-600 p-1 rounded-sm">
            <Icon name="Zap" size={12} className="text-white" />
          </div>
          <span className="text-[11px] font-semibold text-slate-400 tracking-tight">NovaCode IDE — {activeFile.name}</span>
        </div>
        
        <div className="flex-1 flex justify-center">
          <div className="bg-white/5 border border-white/10 px-4 py-0.5 rounded-md flex items-center space-x-2 w-80 max-w-full">
            <Icon name="Search" size={12} className="text-slate-500" />
            <input 
              type="text" 
              placeholder="Search files, commands, or AI..." 
              className="bg-transparent border-none outline-none text-[10px] w-full text-slate-300 placeholder:text-slate-600"
            />
          </div>
        </div>

        <div className="flex items-center space-x-0 w-1/3 justify-end">
          <button className="h-8 w-10 flex items-center justify-center hover:bg-white/10 transition-colors">
            <div className="w-3 h-[1px] bg-slate-400"></div>
          </button>
          <button className="h-8 w-10 flex items-center justify-center hover:bg-white/10 transition-colors">
            <div className="w-2.5 h-2.5 border border-slate-400"></div>
          </button>
          <button className="h-8 w-12 flex items-center justify-center hover:bg-red-600 group transition-colors">
            <Icon name="X" size={14} className="text-slate-400 group-hover:text-white" />
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Activity Bar (Side Taskbar Style) */}
        <div className="w-12 bg-[#0d0d0d]/80 backdrop-blur-xl flex flex-col items-center py-4 border-r border-white/5 space-y-6 shrink-0">
          <button 
            onClick={() => setSidebarTab('files')}
            className={`p-2 rounded-lg transition-all relative ${sidebarTab === 'files' ? 'text-blue-500 bg-white/5' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'}`}
          >
            <Icon name="Files" />
            {sidebarTab === 'files' && <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-blue-500 rounded-full" />}
          </button>
          <button 
            onClick={() => setSidebarTab('git')}
            className={`p-2 rounded-lg transition-all relative ${sidebarTab === 'git' ? 'text-blue-500 bg-white/5' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'}`}
          >
            <Icon name="Git" />
            {sidebarTab === 'git' && <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-blue-500 rounded-full" />}
          </button>
          <button 
            onClick={() => setSidebarTab('debug')}
            className={`p-2 rounded-lg transition-all relative ${sidebarTab === 'debug' ? 'text-blue-500 bg-white/5' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'}`}
          >
            <Icon name="Bug" />
            {sidebarTab === 'debug' && <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-blue-500 rounded-full" />}
          </button>
          <div className="flex-1"></div>
          <button 
            onClick={() => setIsPreviewOpen(!isPreviewOpen)}
            className={`p-2 rounded-lg transition-all ${isPreviewOpen ? 'text-blue-400 bg-blue-500/10' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'}`}
          >
            <Icon name="Layout" />
          </button>
        </div>

        {/* Sidebar Panel (Mica Style) */}
        <div className="w-64 bg-[#0d0d0d]/40 backdrop-blur-2xl border-r border-white/5 flex flex-col shrink-0">
          <div className="p-3 uppercase text-[9px] font-bold text-slate-500 tracking-[0.2em] flex items-center justify-between">
            <span>Explorer</span>
            <button className="p-1 hover:bg-white/5 rounded text-slate-400"><Icon name="Plus" size={14}/></button>
          </div>
          <div className="flex-1 overflow-y-auto py-2">
            {files.map(file => (
              <div 
                key={file.id}
                onClick={() => openFile(file.id)}
                className={`group flex items-center px-4 py-1.5 cursor-pointer transition-all border-l-2 ${activeFileId === file.id ? 'bg-white/5 text-white border-blue-500' : 'text-slate-400 border-transparent hover:bg-white/5 hover:text-slate-200'}`}
              >
                <div className="mr-2">
                  <Icon 
                    name="Files" 
                    size={14} 
                    className={file.name.endsWith('.tsx') ? 'text-blue-400' : (file.name.endsWith('.css') ? 'text-teal-400' : 'text-slate-500')} 
                  />
                </div>
                <span className="text-xs flex-1 truncate">{file.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Editor Content Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#0a0a0a] relative">
          
          {/* Tabs */}
          <div className="flex h-10 bg-[#000000] border-b border-white/5 overflow-hidden shrink-0 items-center px-1">
            <div className="flex flex-1 overflow-x-auto no-scrollbar h-full space-x-1">
              {files.filter(f => f.isOpen).map(file => (
                <div 
                  key={file.id}
                  onClick={() => setActiveFileId(file.id)}
                  className={`flex items-center px-3 cursor-pointer min-w-[120px] max-w-[180px] transition-all relative h-[34px] self-center rounded-t-lg text-[11px] font-medium border-x border-t ${activeFileId === file.id ? 'bg-[#1a1a1a] text-blue-400 border-white/10 z-10' : 'bg-transparent text-slate-500 border-transparent hover:bg-white/5'}`}
                >
                  <Icon name="Files" size={12} className="mr-2 opacity-70" />
                  <span className="truncate flex-1">{file.name}</span>
                  <button 
                    onClick={(e) => closeFile(e, file.id)}
                    className="ml-2 hover:bg-white/10 p-0.5 rounded transition-opacity"
                  >
                    <Icon name="X" size={10} />
                  </button>
                </div>
              ))}
            </div>
            
            <button 
              onClick={() => setIsPreviewOpen(true)}
              className="flex items-center space-x-2 px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold rounded-full shadow-lg shadow-blue-900/20 transition-all mx-2"
            >
              <Icon name="Play" size={12} />
              <span>RUN APP</span>
            </button>
          </div>

          <div className="flex-1 relative flex overflow-hidden">
            <div className="flex-1 flex flex-col relative min-w-0">
              <CodeEditor 
                value={activeFile.content}
                language={activeFile.language}
                onChange={handleFileChange}
              />

              {terminalVisible && (
                <div className="h-64 shrink-0 border-t border-white/5">
                  <Terminal onRunDev={() => setIsPreviewOpen(true)} />
                </div>
              )}
            </div>

            {isPreviewOpen && (
              <div className="w-[45%] shrink-0 p-4 bg-[#0a0a0a] border-l border-white/5">
                <Preview files={files} onClose={() => setIsPreviewOpen(false)} />
              </div>
            )}
          </div>
        </div>

        {/* AI Assistant (Copilot Sidebar) */}
        <AIPanel 
          currentFileContent={activeFile.content} 
          onApplyCode={applyAICode}
        />
      </div>

      {/* Windows Taskbar (Status Bar) */}
      <div className="h-10 bg-[#0d0d0d]/90 backdrop-blur-3xl border-t border-white/5 flex items-center justify-between px-3 shrink-0 z-50">
        <div className="flex items-center space-x-1 w-1/4">
          <button 
            onClick={() => setIsStartMenuOpen(!isStartMenuOpen)}
            className={`p-1.5 rounded-md transition-all ${isStartMenuOpen ? 'bg-blue-600 shadow-blue-500/50' : 'hover:bg-white/10'}`}
          >
            <Icon name="Zap" size={18} className={isStartMenuOpen ? 'text-white' : 'text-blue-500'} />
          </button>
          
          <div className="h-4 w-[1px] bg-white/10 mx-2"></div>
          
          <div className="flex items-center space-x-3 text-[10px] font-medium text-slate-500">
            <div className="flex items-center space-x-1 hover:text-slate-300 cursor-pointer">
              <Icon name="Git" size={12} />
              <span>main*</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Bug" size={12} />
              <span>0</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Mock running apps in taskbar */}
          <div className="w-8 h-8 rounded-md bg-white/5 flex items-center justify-center border-b-2 border-blue-500 shadow-inner">
             <Icon name="Bot" size={16} className="text-blue-400" />
          </div>
          <div className="w-8 h-8 rounded-md hover:bg-white/5 flex items-center justify-center transition-colors">
             <Icon name="Terminal" size={16} className="text-slate-500" />
          </div>
        </div>

        <div className="flex items-center space-x-4 w-1/4 justify-end text-[10px] font-medium text-slate-500">
          <span className="hover:text-slate-300 cursor-pointer">{activeFile.language.toUpperCase()}</span>
          <div className="flex flex-col items-end leading-none">
            <span className="text-[9px] text-slate-300">12:45 PM</span>
            <span className="text-[8px] mt-0.5">10/24/2024</span>
          </div>
          <button 
            className="h-full px-2 hover:bg-white/5 transition-colors border-l border-white/5"
            onClick={() => setTerminalVisible(!terminalVisible)}
          >
            <Icon name="Terminal" size={14} />
          </button>
        </div>
      </div>

      {/* Mock Start Menu for AI Actions */}
      {isStartMenuOpen && (
        <div className="absolute bottom-12 left-3 w-72 bg-[#1a1a1a]/90 backdrop-blur-2xl rounded-xl border border-white/10 shadow-2xl z-[100] p-4 animate-in slide-in-from-bottom-4 fade-in duration-200">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">AI Quick Actions</div>
          <div className="grid grid-cols-1 gap-2">
            <button className="flex items-center space-x-3 p-3 hover:bg-blue-600 rounded-lg group transition-all">
              <div className="p-2 bg-blue-500/20 rounded-md group-hover:bg-white/20"><Icon name="Zap" size={16} className="text-blue-400 group-hover:text-white" /></div>
              <div className="text-left">
                <div className="text-xs font-semibold group-hover:text-white">Optimize Performance</div>
                <div className="text-[9px] text-slate-500 group-hover:text-white/70">Analyze current file for bottlenecks</div>
              </div>
            </button>
            <button className="flex items-center space-x-3 p-3 hover:bg-blue-600 rounded-lg group transition-all">
              <div className="p-2 bg-teal-500/20 rounded-md group-hover:bg-white/20"><Icon name="ShieldCheck" size={16} className="text-teal-400 group-hover:text-white" /></div>
              <div className="text-left">
                <div className="text-xs font-semibold group-hover:text-white">Security Audit</div>
                <div className="text-[9px] text-slate-500 group-hover:text-white/70">Scan for vulnerabilities</div>
              </div>
            </button>
          </div>
          <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-[10px] text-white">JD</div>
              <span className="text-xs font-medium">Developer</span>
            </div>
            <Icon name="Zap" size={14} className="text-blue-500" />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
