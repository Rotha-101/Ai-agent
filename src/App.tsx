import React, { useState, useEffect, useRef } from 'react';
import Plot from 'react-plotly.js';
import { 
  Activity, 
  BarChart3, 
  Battery, 
  Cpu, 
  Database, 
  Download, 
  FileBox, 
  Grid2X2, 
  Settings, 
  Upload, 
  Zap,
  CheckCircle2,
  AlertTriangle,
  FileWarning,
  FileJson,
  FileSpreadsheet,
  FileCode,
  Image as ImageIcon,
  Archive,
  Bot,
  Sparkles,
  Key,
  FileText,
  MessageSquare,
  Send,
  Network,
  Moon,
  Sun,
  X,
  Maximize2,
  Minimize2,
  Check,
  Sliders
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GoogleGenAI } from "@google/genai";
import { AIAgent } from "./components/AIAgent";
import { useAIContext } from './lib/ai-context';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [project, setProject] = useState('SNTK 1000');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSettingsMaximized, setIsSettingsMaximized] = useState(false);

  const isDarkMode = theme === 'dark';
  const fontColor = isDarkMode ? '#E0E0E0' : '#111827';
  const gridColor = isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
  const zeroLineColor = isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = currentTime.toLocaleString('en-US', {
    dateStyle: 'short',
    timeStyle: 'medium',
    hour12: false
  });
  
  // Mock data for the Plotly chart
  const pTotalData = Array.from({ length: 100 }, (_, i) => ({
    x: i,
    y: Math.sin(i / 10) * 100 + 300 + Math.random() * 50
  }));
  const freqBusData = Array.from({ length: 100 }, (_, i) => ({
    x: i,
    y: 50 + Math.random() * 0.2 - 0.1
  }));

  return (
    <div className="flex flex-col h-screen bg-background text-foreground font-sans overflow-hidden">
      {/* Header */}
      <header className="h-12 bg-panel border-b border-border-v flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-red-600 px-2 py-0.5 text-[10px] font-bold text-foreground tracking-widest leading-none">HUAWEI</div>
          <div className="h-4 w-px bg-foreground/20"></div>
          <h1 className="font-bold tracking-tight text-sm">
            EMS TOOLBOX <span className="font-normal text-foreground/50">ENTERPRISE PLATFORM</span>
          </h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-[11px]">
            <span className="text-foreground/40 uppercase">Project:</span>
            <Select value={project} onValueChange={setProject}>
              <SelectTrigger className="h-6 text-[11px] font-bold text-accent-blue bg-blue-500/10 border-0 rounded px-2 w-[160px] focus:ring-0 focus:ring-offset-0">
                <SelectValue placeholder="Select Project" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="SNTL 400" className="text-[11px] font-bold">SNTL 400</SelectItem>
                <SelectItem value="SNTL 600" className="text-[11px] font-bold">SNTL 600</SelectItem>
                <SelectItem value="SNTK 1000" className="text-[11px] font-bold">SNTK 1000</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse"></span>
            <span className="uppercase tracking-wider font-mono">{formattedTime}</span>
          </div>
          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-foreground/5 border border-foreground/10 text-foreground/70 hover:text-foreground transition-colors ml-2"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <div className="h-8 w-8 rounded-full bg-foreground/10 border border-foreground/20 flex items-center justify-center text-[10px]">
            JD
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <nav className="w-48 bg-panel border-r border-border-v flex flex-col shrink-0 justify-between">
          <div>
            <div className="p-3 text-[10px] uppercase tracking-widest text-foreground/30 font-bold">Main Modules</div>
            <div className="flex flex-col">
              <NavItem icon={<Grid2X2 size={14} />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
              <NavItem icon={<Upload size={14} />} label="Upload Center" active={activeTab === 'upload'} onClick={() => setActiveTab('upload')} />
              <NavItem icon={<Activity size={14} />} label="Validation File Debug" active={activeTab === 'signal'} onClick={() => setActiveTab('signal')} />
              <NavItem icon={<Zap size={14} />} label="Cycle Calculation" active={activeTab === 'power'} onClick={() => setActiveTab('power')} />
              <NavItem icon={<Battery size={14} />} label="Daily Evaluation Graph" active={activeTab === 'soc'} onClick={() => setActiveTab('soc')} />
              <NavItem icon={<Download size={14} />} label="Report Export" active={activeTab === 'export'} onClick={() => setActiveTab('export')} />
              <NavItem icon={<Archive size={14} />} label="Download Data" active={activeTab === 'download'} onClick={() => setActiveTab('download')} />
              <NavItem icon={<Bot size={14} />} label="AI Agent" active={activeTab === 'ai'} onClick={() => setActiveTab('ai')} />
            </div>
          </div>
          <div className="p-2 border-t border-border-v">
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="w-full flex items-center gap-3 px-2 py-2 text-left transition-colors font-medium text-[11px] outline-none hover:bg-foreground/5 text-foreground/60 hover:text-foreground rounded-sm"
            >
              <span className="flex items-center justify-center opacity-70"><Settings size={14} /></span>
              Settings
            </button>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 flex flex-col p-4 gap-4 overflow-hidden">
          
          {/* KPI Cards */}
          {activeTab !== 'upload' && (
            <section className={`grid ${project === 'SNTL 400' ? 'grid-cols-3' : 'grid-cols-4'} gap-4 shrink-0`}>
              <KpiCard 
                title="Plant 1 Status" 
                value="842.15" 
                unit="MW" 
                subtext="+1.2% Target Deviation" 
                subtextColor="text-green-500" 
                bgClass="bg-green-500/5"
                borderColor="border-green-500/20 border-t-green-500"
              />
              <KpiCard 
                title="Plant 2 Status" 
                value="68.4" 
                unit="%" 
                subtext="Balancing Required (Δ3.2%)" 
                subtextColor="text-yellow-400" 
                bgClass="bg-yellow-400/5"
                borderColor="border-yellow-400/20 border-t-yellow-400"
              />
              {project !== 'SNTL 400' && (
                <KpiCard 
                  title="Plant 3 Status" 
                  value="98.2" 
                  unit="%" 
                  subtext="Predictive EOL: 2031-Q4" 
                  subtextColor="text-foreground/60" 
                  bgClass="bg-blue-500/5"
                  borderColor="border-blue-500/20 border-t-blue-500"
                />
              )}
              <KpiCard 
                title="Data Quality" 
                value="99.98" 
                unit="%" 
                subtext="Signals Synced: 14,204" 
                subtextColor="text-foreground/60" 
                bgClass="bg-purple-500/5"
                borderColor="border-purple-500/20 border-t-purple-500"
              />
            </section>
          )}

          {activeTab === 'upload' ? (
            <section className="flex-1 bg-panel border border-border-v rounded-sm flex flex-col relative overflow-hidden">
              <div className="p-3 border-b border-border-v flex items-center justify-between bg-surface/50 shrink-0">
                <div className="font-bold text-[11px] uppercase tracking-wider">
                  Data Ingestion Pipeline
                </div>
              </div>
              <div className="flex-1 flex flex-col p-4 bg-background/50 overflow-y-auto w-full gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full shrink-0 min-h-[300px]">
                  <div className="flex-1 flex flex-col items-center justify-center p-12 border-2 border-dashed border-border-v rounded-lg bg-surface/30 hover:bg-surface/60 transition-colors cursor-pointer group h-full">
                    <div className="h-20 w-20 rounded-full bg-accent-blue/10 flex items-center justify-center group-hover:bg-accent-blue/20 transition-colors">
                      <Upload size={32} className="text-accent-blue" />
                    </div>
                    <div className="text-center mt-6">
                      <h3 className="font-bold text-[15px] mb-2 tracking-tight">Drag & Drop Archive or Folder</h3>
                      <p className="text-[12px] text-foreground/50 mb-8 max-w-sm mx-auto leading-relaxed">
                        Upload ZIP, RAR, 7Z archives or select a directory. System will automatically extract and parse all XLSX/CSV files inside.
                      </p>
                      <div className="flex gap-4 justify-center">
                        <Button className="bg-accent-blue text-foreground hover:bg-blue-600 h-9 text-[12px] px-8 font-bold">
                          Select Archive
                        </Button>
                        <Button variant="outline" className="border-border-v hover:bg-foreground/10 h-9 text-[12px] px-8 text-foreground bg-transparent font-bold">
                          Select Folder
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col items-center justify-center p-12 border-2 border-dashed border-border-v rounded-lg bg-surface/30 hover:bg-surface/60 transition-colors cursor-pointer group h-full">
                    <div className="h-20 w-20 rounded-full bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                      <Network size={32} className="text-green-500" />
                    </div>
                    <div className="text-center mt-6">
                      <h3 className="font-bold text-[15px] mb-2 tracking-tight flex items-center justify-center gap-2">
                        Connect to Device via Network
                      </h3>
                      <p className="text-[12px] text-foreground/50 mb-8 max-w-sm mx-auto leading-relaxed">
                        Establish a direct connection to devices on the local network via IP to pull data streams directly without manual file exchange.
                      </p>
                      <div className="flex gap-4 justify-center">
                        <Button variant="outline" className="border-green-500/50 text-green-500 hover:bg-green-500 hover:text-foreground h-9 text-[12px] px-8 font-bold transition-colors">
                          Configure Connection
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full bg-surface/10 border border-foreground/5 rounded-lg p-6 shrink-0 shadow-lg">
                  <h4 className="text-[12px] font-bold text-accent-blue mb-6 uppercase tracking-widest flex items-center gap-2 border-b border-foreground/5 pb-3">
                    <FileWarning size={16} /> How to Upload Data Correctly
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="flex flex-col gap-3">
                       <div className="flex items-center gap-2 text-foreground/90 text-[11px] font-bold uppercase tracking-wider">
                          <span className="w-6 h-6 rounded bg-accent-blue/10 border border-accent-blue/30 flex items-center justify-center text-accent-blue">1</span>
                          Prepare Files
                       </div>
                       <p className="text-[11px] text-foreground/50 leading-relaxed font-mono">
                          Ensure all your files are in XLSX or CSV format. Rename them clearly according to the plant unit or source for optimal parsing.
                       </p>
                    </div>
                    <div className="flex flex-col gap-3">
                       <div className="flex items-center gap-2 text-foreground/90 text-[11px] font-bold uppercase tracking-wider">
                          <span className="w-6 h-6 rounded bg-accent-blue/10 border border-accent-blue/30 flex items-center justify-center text-accent-blue">2</span>
                          Organize Data
                       </div>
                       <p className="text-[11px] text-foreground/50 leading-relaxed font-mono">
                          Group related data into a single folder or Zip archive. The system automatically detects and parses directories hierarchically.
                       </p>
                    </div>
                    <div className="flex flex-col gap-3">
                       <div className="flex items-center gap-2 text-foreground/90 text-[11px] font-bold uppercase tracking-wider">
                          <span className="w-6 h-6 rounded bg-accent-blue/10 border border-accent-blue/30 flex items-center justify-center text-accent-blue">3</span>
                          Upload & Validate
                       </div>
                       <p className="text-[11px] text-foreground/50 leading-relaxed font-mono">
                          Drag and drop the folder into the zone above. The Audit Engine will parse meta data and run continuous validation automatically.
                       </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ) : activeTab === 'signal' ? (
            <ValidationDebug />
          ) : activeTab === 'power' ? (
            <CycleCalculation />
          ) : activeTab === 'soc' ? (
            <DailyEvaluationGraph theme={theme} project={project} />
          ) : activeTab === 'export' ? (
            <section className="flex-1 min-h-0 bg-panel border border-border-v rounded-sm flex flex-col relative overflow-hidden">
              <div className="px-3 py-2 border-b border-border-v flex items-center justify-between bg-surface/50 shrink-0">
                <div className="font-bold text-[11px] uppercase tracking-wider flex items-center gap-2">
                  <Download size={14} className="text-accent-blue" />
                  Report Export <span className="text-accent-blue opacity-80 pl-1">(Data Warehouse)</span>
                </div>
              </div>
              <div className="flex-1 flex flex-col p-4 bg-background/50 overflow-y-auto w-full">
                 <div className="grid grid-cols-2 md:grid-cols-6 gap-4 w-full shrink-0">
                     <button className="h-20 bg-green-500/5 border border-green-500/20 border-t-2 border-t-green-500 hover:bg-green-500/10 hover:border-green-500/40 flex flex-col items-center justify-center gap-2 transition-all outline-none rounded-sm group relative">
                       <FileSpreadsheet size={24} className="text-green-500 group-hover:scale-110 transition-transform" />
                       <span className="text-[10px] font-bold text-green-500/80 uppercase tracking-widest">Excel (.xlsx)</span>
                    </button>
                     <button className="h-20 bg-foreground/5 border border-foreground/10 border-t-2 border-t-foreground/40 hover:bg-foreground/10 hover:border-foreground/20 flex flex-col items-center justify-center gap-2 transition-all outline-none rounded-sm group relative">
                       <FileText size={24} className="text-foreground/40 group-hover:scale-110 transition-transform" />
                       <span className="text-[10px] font-bold text-foreground/60 uppercase tracking-widest">Raw (.csv)</span>
                    </button>
                     <button className="h-20 bg-yellow-400/5 border border-yellow-400/20 border-t-2 border-t-yellow-400 hover:bg-yellow-400/10 hover:border-yellow-400/40 flex flex-col items-center justify-center gap-2 transition-all outline-none rounded-sm group relative">
                       <FileJson size={24} className="text-yellow-400 group-hover:scale-110 transition-transform" />
                       <span className="text-[10px] font-bold text-yellow-400/80 uppercase tracking-widest">JSON (.json)</span>
                    </button>
                     <button className="h-20 bg-purple-400/5 border border-purple-400/20 border-t-2 border-t-purple-400 hover:bg-purple-400/10 hover:border-purple-400/40 flex flex-col items-center justify-center gap-2 transition-all outline-none rounded-sm group relative">
                       <ImageIcon size={24} className="text-purple-400 group-hover:scale-110 transition-transform" />
                       <span className="text-[10px] font-bold text-purple-400/80 uppercase tracking-widest">Image (.png)</span>
                    </button>
                     <button className="h-20 bg-red-500/5 border border-red-500/20 border-t-2 border-t-red-500 hover:bg-red-500/10 hover:border-red-500/40 flex flex-col items-center justify-center gap-2 transition-all outline-none rounded-sm group relative">
                       <FileCode size={24} className="text-red-500 group-hover:scale-110 transition-transform" />
                       <span className="text-[10px] font-bold text-red-500/80 uppercase tracking-widest">Doc (.pdf)</span>
                    </button>
                     <button className="h-20 bg-blue-400/5 border border-blue-400/20 border-t-2 border-t-blue-400 hover:bg-blue-400/10 hover:border-blue-400/40 flex flex-col items-center justify-center gap-2 transition-all outline-none rounded-sm group relative">
                       <Archive size={24} className="text-blue-400 group-hover:scale-110 transition-transform" />
                       <span className="text-[10px] font-bold text-blue-400/80 uppercase tracking-widest">Archive (.zip)</span>
                    </button>
                 </div>
                 
                 <div className="text-foreground/50 text-[12px] font-mono flex-1 flex items-center justify-center uppercase tracking-widest text-center mt-8 border-t border-foreground/10 pt-8">
                    &gt;_ SELECT A FORMAT TO EXPORT DATA.
                 </div>
              </div>
            </section>
          ) : activeTab === 'download' ? (
            <section className="flex-1 min-h-0 bg-panel border border-border-v rounded-sm flex flex-col relative overflow-hidden">
              <div className="px-3 py-2 border-b border-border-v flex items-center justify-between bg-surface/50 shrink-0">
                <div className="font-bold text-[11px] uppercase tracking-wider flex items-center gap-2">
                  <Archive size={14} className="text-accent-blue" />
                  Download Data <span className="text-accent-blue opacity-80 pl-1">(&gt;10M Support)</span>
                </div>
              </div>
              <div className="flex-1 flex flex-col p-6 bg-background/50 overflow-y-auto w-full gap-6">
                 <div className="text-[12px] text-foreground/70 max-w-2xl leading-relaxed">
                   Export large telemetry datasets packaged as compressed ZIP archives. Specifically formatted for sharing via Synohq or Discord which have file size constraints.
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full shrink-0">
                     <button className="p-6 bg-blue-500/5 border border-blue-500/20 border-t-2 border-t-blue-500 hover:bg-blue-500/10 hover:border-blue-500/40 flex items-center gap-4 transition-all outline-none rounded-sm group relative text-left">
                       <div className="h-16 w-16 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
                         <Archive size={28} className="text-blue-500 group-hover:scale-110 transition-transform" />
                       </div>
                       <div>
                         <div className="text-[15px] font-bold text-foreground mb-1 tracking-tight">Synohq Data ZIP</div>
                         <div className="text-[11px] text-blue-500/80 uppercase tracking-widest font-mono mt-1">&gt;10M Dataset Archive</div>
                         <div className="text-[11px] text-foreground/50 mt-2">Exports full timeseries telemetry split automatically into volumes suitable for Synohq ingress.</div>
                       </div>
                    </button>
                    
                    <button className="p-6 bg-[#5865F2]/5 border border-[#5865F2]/20 border-t-2 border-t-[#5865F2] hover:bg-[#5865F2]/10 hover:border-[#5865F2]/40 flex items-center gap-4 transition-all outline-none rounded-sm group relative text-left">
                       <div className="h-16 w-16 rounded-full bg-[#5865F2]/10 flex items-center justify-center shrink-0">
                         <Archive size={28} className="text-[#5865F2] group-hover:scale-110 transition-transform" />
                       </div>
                       <div>
                         <div className="text-[15px] font-bold text-foreground mb-1 tracking-tight">Discord Parts ZIP</div>
                         <div className="text-[11px] text-[#5865F2]/80 uppercase tracking-widest font-mono mt-1">&lt;10M Split Volumes</div>
                         <div className="text-[11px] text-foreground/50 mt-2">Packages data into multi-part zip archives guaranteeing no file exceeds Discord's 10M tier limit.</div>
                       </div>
                    </button>
                 </div>
              </div>
            </section>
          ) : activeTab === 'ai' ? (
            <AIAgent />
          ) : (
            <section className="flex-1 min-h-0 bg-panel border border-border-v rounded-sm flex flex-col relative overflow-hidden">
              <div className="px-3 py-2 border-b border-border-v flex items-center justify-between bg-surface/50 shrink-0">
                <div className="font-bold text-[11px] uppercase tracking-wider">
                  Primary Operation Plot: <span className="text-accent-blue">P_TOTAL vs FREQ_BUS</span>
                </div>
                <div className="flex gap-2">
                  <button className="px-2 py-1 bg-foreground/5 border border-foreground/10 rounded text-[10px] hover:bg-foreground/10 transition-colors">1H</button>
                  <button className="px-2 py-1 bg-accent-blue text-foreground rounded text-[10px] hover:bg-blue-500 transition-colors">6H</button>
                  <button className="px-2 py-1 bg-foreground/5 border border-foreground/10 rounded text-[10px] hover:bg-foreground/10 transition-colors">24H</button>
                </div>
              </div>
              
              <div className="flex-1 grid-overlay relative w-full h-full p-2">
                 <Plot
                    data={[
                      {
                        x: pTotalData.map(d => d.x),
                        y: pTotalData.map(d => d.y),
                        type: 'scatter',
                        mode: 'lines',
                        name: 'Active Power (MW)',
                        line: { color: '#00A3FF', width: 2 },
                        fill: 'tozeroy',
                        fillcolor: 'rgba(0,163,255,0.1)'
                      },
                      {
                        x: freqBusData.map(d => d.x),
                        y: freqBusData.map(d => d.y),
                        type: 'scatter',
                        mode: 'lines',
                        name: 'Grid Freq (Hz)',
                        yaxis: 'y2',
                        line: { color: '#EAB308', width: 1.5 }
                      }
                    ]}
                    layout={{
                      autosize: true,
                      margin: { t: 10, r: 50, l: 50, b: 30 },
                      paper_bgcolor: 'transparent',
                      plot_bgcolor: 'transparent',
                      font: { family: 'JetBrains Mono', size: 10, color: fontColor },
                      xaxis: {
                        showgrid: true,
                        gridcolor: gridColor,
                        zerolinecolor: zeroLineColor
                      },
                      yaxis: {
                        title: { text: 'P (MW)' },
                        showgrid: true,
                        gridcolor: gridColor,
                        zerolinecolor: zeroLineColor,
                        color: '#00A3FF'
                      },
                      yaxis2: {
                        title: { text: 'Freq (Hz)' },
                        overlaying: 'y',
                        side: 'right',
                        showgrid: false,
                        color: '#EAB308',
                        range: [49.5, 50.5]
                      },
                      showlegend: true,
                      legend: {
                        orientation: 'h',
                        y: 1.1,
                        x: 0,
                        font: { color: fontColor }
                      },
                      hoverlabel: { bgcolor: isDarkMode ? '#1C1F26' : '#FFFFFF', font: { color: fontColor } }
                    }}
                    useResizeHandler={true}
                    style={{ width: '100%', height: '100%' }}
                    config={{ displayModeBar: false }}
                  />
              </div>
            </section>
          )}

          {/* Event Log Table */}
          {activeTab !== 'upload' && activeTab !== 'soc' && (
            <section className="h-48 bg-panel border border-border-v rounded-sm flex flex-col shrink-0 overflow-hidden">
              <div className="flex bg-surface border-b border-border-v text-[10px] font-bold uppercase shrink-0">
                <div className="w-12 p-2 pl-4 border-r border-border-v/50 text-center opacity-70">#</div>
                <div className="w-36 p-2 border-r border-border-v/50 opacity-70">Timestamp</div>
                <div className="w-36 p-2 border-r border-border-v/50 opacity-70">Plant ID</div>
                <div className="w-56 p-2 border-r border-border-v/50 opacity-70">Source File</div>
                <div className="flex-1 p-2 border-r border-border-v/50 opacity-70">Classification</div>
                <div className="w-28 p-2 text-center opacity-70">Status</div>
              </div>
              
              <div className="flex-1 overflow-y-auto text-[11px] font-mono scrollbar-thin">
                <LogTableRow index="01" time="2024-05-12 14:22:01" plant="PLANT_A_UNIT_01" file="ems_log_sntl400.xlsx" classification="TELEMETRY_PQ_ACTIVE" status="VALIDATED" statusColor="green" />
                <LogTableRow index="02" time="2024-05-12 14:22:15" plant="PLANT_A_UNIT_04" file="ess_soc_history.csv" classification="ANOMALY_GAP_DETECTED (450ms)" status="INTERPOLATED" statusColor="yellow" rowClass="bg-yellow-400/5 hover:bg-yellow-400/10" />
                <LogTableRow index="03" time="2024-05-12 14:23:02" plant="CENTRAL_LOGGER_01" file="smartlogger_diag.zip" classification="COMM_HEARTBEAT_NORMAL" status="VALIDATED" statusColor="green" />
                <LogTableRow index="04" time="2024-05-12 14:23:45" plant="PLANT_B_POC" file="grid_operator_cmd.xlsx" classification="NCC_COMMAND_SETPOINT" status="VALIDATED" statusColor="green" />
                <LogTableRow index="05" time="2024-05-12 14:24:10" plant="PLANT_C_UNIT_02" file="telemetry_packet_rx.csv" classification="DATA_CORRUPTION_INVALID_TYPE" status="REJECTED" statusColor="red" rowClass="bg-red-500/5 hover:bg-red-500/10 text-red-100" />
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Settings Modal */}
      {isSettingsOpen && (
        <SettingsWindow
          onClose={() => setIsSettingsOpen(false)}
          isMaximized={isSettingsMaximized}
          onToggleMaximize={() => setIsSettingsMaximized(!isSettingsMaximized)}
        />
      )}
    </div>
  );
}

// Subcomponents

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-4 py-2 text-left transition-colors font-medium text-[11px] outline-none",
        active 
          ? "bg-accent-blue/10 border-r-2 border-accent-blue text-foreground" 
          : "hover:bg-foreground/5 text-foreground/60 hover:text-foreground"
      )}
    >
      <span className={cn("flex items-center justify-center opacity-70", active && "text-accent-blue opacity-100")}>{icon}</span>
      {label}
    </button>
  );
}

function KpiCard({ title, value, unit, subtext, subtextColor, borderColor, bgClass }: { title: string, value: string, unit: string, subtext: string, subtextColor: string, borderColor?: string, bgClass?: string }) {
  return (
    <div className={cn("border border-t-2 p-3 rounded-sm flex flex-col transition-colors", bgClass ? bgClass : "bg-panel", borderColor ? borderColor : "border-border-v border-t-border-v")}>
      <div className="text-[10px] text-foreground/40 uppercase mb-1 font-bold">{title}</div>
      <div className="text-2xl font-bold font-mono tracking-tight flex items-baseline gap-1">
        {value} <span className="text-xs font-normal opacity-50 font-sans tracking-normal">{unit}</span>
      </div>
      <div className={cn("text-[10px] mt-1 font-medium", subtextColor)}>{subtext}</div>
    </div>
  );
}

function LogTableRow({ index, time, plant, file, classification, status, statusColor, rowClass }: { index: string, time: string, plant: string, file: string, classification: string, status: string, statusColor: 'green' | 'yellow' | 'red', rowClass?: string }) {
  const dotColor = {
    green: "bg-green-500",
    yellow: "bg-yellow-400",
    red: "bg-red-500"
  }[statusColor];

  return (
    <div className={cn("flex border-b border-border-v/30 transition-colors", rowClass || "hover:bg-foreground/5")}>
      <div className="w-12 p-2 pl-4 border-r border-border-v/30 text-center opacity-40">{index}</div>
      <div className="w-36 p-2 border-r border-border-v/30">{time}</div>
      <div className="w-36 p-2 border-r border-border-v/30">{plant}</div>
      <div className="w-56 p-2 border-r border-border-v/30 text-accent-blue truncate" title={file}>{file}</div>
      <div className="flex-1 p-2 border-r border-border-v/30 truncate" title={classification}>{classification}</div>
      <div className="w-28 p-2 flex justify-center items-center gap-2 text-[10px] font-bold tracking-wider">
        <span className={cn("w-1.5 h-1.5 rounded-full inline-block", dotColor)}></span> 
        {status}
      </div>
    </div>
  );
}

function ValidationDebug() {
  const [logs, setLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const runAudit = () => {
    setIsRunning(true);
    setLogs([]);
    
    // Simulate async audit based on MATLAB script
    const fullLogs = [
      '=========================================',
      'ROOT FOLDER: /storage/raw/ems_export_20240512',
      'Found 184 .xlsx files (recursive)',
      'Output DEBUG Excel (1 sheet): /storage/exports/SWG_FileAudit_DEBUG_20240512_142201.xlsx',
      '=========================================',
      '',
      '================= FILE COUNT DEBUG =================',
      'TOTAL ESS files found: 147 (expected 147)',
      'TOTAL SmartLogger files found: 37 (expected 37)',
      '',
      'SWG-01:',
      '  ESS files: 64 (expected 64)',
      '  SmartLogger files: 16 (expected 16)',
      '',
      'SWG-02:',
      '  ESS files: 40 (expected 40)',
      '  SmartLogger files: 10 (expected 10)',
      '',
      'SWG-03:',
      '  ESS files: 43 (expected 43)',
      '  SmartLogger files: 11 (expected 11)',
      '',
      '================= DUPLICATE CHECK =================',
      'No ESS duplicates detected (same SWG+Block+ESS in multiple files).',
      'No SmartLogger duplicates detected (same SWG+Block in multiple files).',
      '',
      '================= COMPLETENESS CHECK =================',
      'SWG-01 SmartLogger: All expected blocks present ✅',
      'SWG-01 ESS per-block check:',
      ...([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17].map(b => `  Block ${b.toString().padStart(2, '0')}: OK ✅ (found ESS=[1 2 3 4])`)),
      'SWG-02 SmartLogger: All expected blocks present ✅',
      'SWG-02 ESS per-block check:',
      ...([15, 18, 21, 24, 27, 30, 31, 32, 33, 34].map(b => `  Block ${b.toString().padStart(2, '0')}: OK ✅ (found ESS=[1 2 3 4])`)),
      'SWG-03 SmartLogger: All expected blocks present ✅',
      'SWG-03 ESS per-block check:',
      ...([19, 20, 22, 23, 25, 26, 28, 29, 35, 36, 37].map(b => {
         if (b === 37) return `  Block ${b.toString().padStart(2, '0')}: OK ✅ (found ESS=[1 2 3])`;
         return `  Block ${b.toString().padStart(2, '0')}: OK ✅ (found ESS=[1 2 3 4])`;
      })),
      '',
      '================= 5-MINUTE INTERVAL DEBUG =================',
      '[ALERT] Missing 5-minute interval(s): ess_historical_SWG03_B22_ESS04.csv | from 2024-05-12 10:15:00 to 2024-05-12 10:30:00 | missing count = 2 | missing range = 2024-05-12 10:20:00 -> 2024-05-12 10:25:00',
      '[WARN] No DateTime data found for interval check: ems_invalid.xlsx | UNKNOWN',
      '',
      'Checked files with no interval issue: 182',
      '',
      '================= DATE RANGE ALERTS =================',
      'No header-date vs StartTime date mismatches detected (best-effort scan).',
      '',
      '[NOTE] HeaderDate(s) detected in files: 2024-05-12',
      '',
      '✅ DEBUG Excel saved (1 sheet): /storage/exports/SWG_FileAudit_DEBUG_20240512_142201.xlsx'
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < fullLogs.length) {
        setLogs(prev => [...prev, fullLogs[i]]);
        i++;
      } else {
        clearInterval(interval);
        setIsRunning(false);
      }
    }, 40); // fast progressive rendering
  };

  return (
    <section className="flex-1 bg-panel border border-border-v rounded-sm flex flex-col relative overflow-hidden">
      <div className="px-3 py-2 border-b border-border-v flex items-center justify-between bg-surface/50 shrink-0">
        <div className="font-bold text-[11px] uppercase tracking-wider flex items-center gap-2">
          <Activity size={14} className="text-accent-blue" />
          Validation File Debug <span className="text-accent-blue opacity-80 pl-1">(Audit Engine)</span>
        </div>
        <Button 
          variant="outline"
          size="sm" 
          className="h-7 text-[11px] bg-accent-blue/10 border-accent-blue/30 text-accent-blue hover:bg-accent-blue hover:text-foreground transition-colors font-bold" 
          onClick={runAudit}
          disabled={isRunning}
        >
          {isRunning ? 'Running...' : 'Run Audit Script'}
        </Button>
      </div>
      <div className="flex-1 flex overflow-hidden">
         {/* Left sidebar for config */}
         <div className="w-72 border-r border-border-v bg-surface/20 p-4 shrink-0 overflow-y-auto hidden md:block">
            <h4 className="text-[11px] font-bold text-foreground/50 mb-4 uppercase tracking-wider border-b border-foreground/10 pb-2">Config Parameters</h4>
            
            <div className="space-y-4 text-[10px] font-mono text-foreground/70">
               <div>
                 <div className="text-accent-blue font-bold mb-1">SWG 01 (16 SmartLogger, 64 ESS)</div>
                 <div className="bg-foreground/5 p-2 rounded border border-foreground/5 whitespace-normal leading-relaxed">
                   Blocks: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17]
                 </div>
               </div>
               <div>
                 <div className="text-accent-blue font-bold mb-1">SWG 02 (10 SmartLogger, 40 ESS)</div>
                 <div className="bg-foreground/5 p-2 rounded border border-foreground/5 whitespace-normal leading-relaxed">
                   Blocks: [15,18,21,24,27,30,31,32,33,34]
                 </div>
               </div>
               <div>
                 <div className="text-accent-blue font-bold mb-1">SWG 03 (11 SmartLogger, 43 ESS)</div>
                 <div className="bg-foreground/5 p-2 rounded border border-foreground/5 whitespace-normal leading-relaxed">
                   Blocks: [19,20,22,23,25,26,28,29,35,36,37]<br/>
                   <span className="text-yellow-400 mt-1 block">*Block 37: [1,2,3] ESS only</span>
                 </div>
               </div>
               
               <div className="pt-4 mt-6 border-t border-border-v">
                 <div className="text-foreground font-bold mb-2 uppercase tracking-wide">Validation Checks:</div>
                 <ul className="list-disc pl-4 space-y-2 opacity-80">
                   <li>Metadata Column Parser</li>
                   <li>Type Classifier (ESS vs SMART)</li>
                   <li>Duplicate File Checker</li>
                   <li>Missing File Detector</li>
                   <li>5-Minute Interval Continuous Test</li>
                   <li>Header Date vs StartTime Mismatch</li>
                 </ul>
               </div>
            </div>
         </div>
         
         {/* Right area for terminal logs */}
         <div className="flex-1 bg-background/50 p-4 overflow-y-auto font-mono text-[11px] leading-6 relative">
            {logs.length === 0 ? (
              <div className="text-foreground/30 flex items-center justify-center h-full text-[12px] opacity-70">
                &gt;_ SYSTEM READY. AWAITING AUDIT EXECUTION.
              </div>
            ) : (
              <div className="pb-8">
                {logs.map((log, i) => {
                   const text = log || '';
                   return (
                     <div key={i} className={cn(
                        text.includes('[ALERT]') && "text-red-400 font-bold",
                        text.includes('[WARN]') && "text-yellow-400",
                        text.includes('✅') && "text-green-400",
                        text.startsWith('====') && "text-accent-blue font-bold my-2",
                        !text.includes('[') && !text.startsWith('====') && "text-foreground/80"
                     )}>
                       {text}
                     </div>
                   );
                })}
                {isRunning && (
                  <div className="text-foreground/50 animate-pulse mt-2">_</div>
                )}
              </div>
            )}
         </div>
      </div>
    </section>
  );
}

function CycleCalculation() {
  const [yesterdayValue, setYesterdayValue] = useState<number | null>(null);
  const [todayValue, setTodayValue] = useState<number | null>(null);
  const [cycleCount, setCycleCount] = useState<number | null>(null);

  const yesterdayInputRef = useRef<HTMLInputElement>(null);
  const todayInputRef = useRef<HTMLInputElement>(null);

  const handleYesterdayClick = () => yesterdayInputRef.current?.click();
  const handleTodayClick = () => todayInputRef.current?.click();

  const handleYesterdayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setYesterdayValue(1450.5);
    }
  };

  const handleTodayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setTodayValue(1465.3);
    }
  };
  
  const handleCalculate = () => {
    if (yesterdayValue !== null && todayValue !== null) {
      setCycleCount(Number((todayValue - yesterdayValue).toFixed(2)));
    }
  };

  return (
    <section className="flex-1 min-h-0 bg-panel border border-border-v rounded-sm flex flex-col relative overflow-hidden">
      <div className="px-3 py-2 border-b border-border-v flex items-center justify-between bg-surface/50 shrink-0">
        <div className="font-bold text-[11px] uppercase tracking-wider flex items-center gap-2">
          <Zap size={14} className="text-accent-blue" />
          Cycle Calculation <span className="text-accent-blue opacity-80 pl-1">(Processing Engine)</span>
        </div>
      </div>
      <div className="flex-1 flex flex-col p-4 bg-background/50 overflow-y-auto w-full">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full shrink-0">
            <input type="file" ref={yesterdayInputRef} className="hidden" onChange={handleYesterdayChange} accept=".csv,.json,.parquet" />
            <button onClick={handleYesterdayClick} className={cn("h-20 bg-surface/30 border-2 rounded-md hover:bg-surface/50 flex flex-col items-center justify-center gap-2 transition-all group", yesterdayValue !== null ? "border-green-500/50 border-solid" : "border-foreground/10 border-dashed hover:border-accent-blue/50 hover:bg-accent-blue/10")}>
               {yesterdayValue !== null ? (
                 <CheckCircle2 size={24} className="text-green-500" />
               ) : (
                 <Upload size={24} className="text-foreground/40 group-hover:text-accent-blue group-hover:-translate-y-1 transition-transform" />
               )}
               <span className="text-[10px] font-bold text-foreground/80 uppercase tracking-widest">
                 {yesterdayValue !== null ? "Yesterday Data Loaded" : "Drop Yesterday Data"}
               </span>
            </button>
            <input type="file" ref={todayInputRef} className="hidden" onChange={handleTodayChange} accept=".csv,.json,.parquet" />
            <button onClick={handleTodayClick} className={cn("h-20 bg-surface/30 border-2 rounded-md hover:bg-surface/50 flex flex-col items-center justify-center gap-2 transition-all group", todayValue !== null ? "border-green-500/50 border-solid" : "border-foreground/10 border-dashed hover:border-accent-blue/50 hover:bg-accent-blue/10")}>
               {todayValue !== null ? (
                 <CheckCircle2 size={24} className="text-green-500" />
               ) : (
                 <Upload size={24} className="text-foreground/40 group-hover:text-accent-blue group-hover:-translate-y-1 transition-transform" />
               )}
               <span className="text-[10px] font-bold text-foreground/80 uppercase tracking-widest">
                 {todayValue !== null ? "Today Data Loaded" : "Drop Today Data"}
               </span>
            </button>
            <button onClick={handleCalculate} className="h-20 bg-surface/30 border border-foreground/10 rounded-md hover:bg-accent-blue/20 hover:border-accent-blue/50 flex flex-col items-center justify-center gap-2 transition-all group">
               <Zap size={24} className="text-accent-blue group-hover:scale-110 transition-transform" />
               <span className="text-[10px] font-bold text-foreground/80 uppercase tracking-widest">Calculate Cycle</span>
            </button>
         </div>

         <div className="flex-1 flex flex-col mt-4 w-full">
            <div className="bg-surface/30 border border-foreground/10 rounded-md p-6 relative overflow-hidden w-full flex flex-col h-full">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-foreground/5 pb-8 mb-8">
                 <div className="flex flex-col gap-2">
                    <span className="text-foreground/50 text-[10px] tracking-widest uppercase font-mono">Yesterday Total (MWh)</span>
                    <span className="text-foreground font-mono text-3xl">{yesterdayValue !== null ? yesterdayValue.toFixed(2) : '---.--'}</span>
                 </div>
                 <div className="flex flex-col gap-2">
                    <span className="text-foreground/50 text-[10px] tracking-widest uppercase font-mono">Today Total (MWh)</span>
                    <span className="text-foreground font-mono text-3xl">{todayValue !== null ? todayValue.toFixed(2) : '---.--'}</span>
                 </div>
               </div>
               
               <div className="flex flex-col justify-center items-center flex-1">
                  <span className="text-foreground/80 text-[11px] tracking-widest uppercase font-bold flex items-center gap-2 mb-4">
                     <Activity size={16} className="text-accent-blue" />
                     Cycle Count Result
                  </span>
                  <span className={cn("font-mono text-5xl font-bold", cycleCount !== null ? "text-green-400" : "text-foreground/20")}>
                     {cycleCount !== null ? `+${cycleCount.toFixed(2)}` : '---.--'}
                  </span>
               </div>
               
               <div className="text-center mt-auto pt-6 text-foreground/20 text-[10px] font-mono tracking-widest">
                 FORMULA USED: [ TODAY DATA ] - [ YESTERDAY DATA ]
               </div>
            </div>
         </div>
      </div>
    </section>
  );
}

function DailyEvaluationGraph({ theme, project }: { theme: 'dark' | 'light', project: string }) {
  const [graphType, setGraphType] = useState('line');
  const [selectedPlant, setSelectedPlant] = useState('plant1');

  // Ensure selectedPlant is valid for the current project
  useEffect(() => {
    if (project === 'SNTL 400' && selectedPlant === 'plant3') {
      setSelectedPlant('plant1');
    }
  }, [project, selectedPlant]);
  const [activeMetric, setActiveMetric] = useState('soc');
  const [timeframe, setTimeframe] = useState('6h');
  
  const [chartConfig, setChartConfig] = useState({
    grid: true,
    legend: true,
    smooth: false,
    markers: false,
    area: false,
    tooltip: true,
  });
  const [showCustomization, setShowCustomization] = useState(true);
  
  // mock data
  const pTotalData = Array.from({ length: 100 }, (_, i) => ({
    x: i,
    y: Math.sin(i / 10) * 100 + 300 + Math.random() * 50
  }));
  const freqBusData = Array.from({ length: 100 }, (_, i) => ({
    x: i,
    y: 50 + Math.random() * 0.2 - 0.1
  }));
  const pieData = [
    { label: 'Solar', value: 450 },
    { label: 'Wind', value: 300 },
    { label: 'Battery', value: 150 },
    { label: 'Grid', value: 100 }
  ];

  const renderPlot = () => {
    const isGridOff = !chartConfig.grid;
    const isSmooth = chartConfig.smooth;
    const showLegend = chartConfig.legend;
    const showMarkers = chartConfig.markers;
    const fillArea = chartConfig.area;
    const hideTooltip = !chartConfig.tooltip;

    const isDarkMode = theme === 'dark';
    const fontColor = isDarkMode ? '#E0E0E0' : '#111827';
    const gridColor = isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
    const zeroLineColor = isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';

    if (graphType === 'donut' || graphType === 'pie') {
      return (
        <Plot
          data={[
            {
              values: pieData.map(d => d.value),
              labels: pieData.map(d => d.label),
              type: 'pie',
              hole: graphType === 'donut' ? 0.6 : 0,
              marker: {
                colors: ['#00A3FF', '#EAB308', '#22C55E', '#A855F7']
              },
              textinfo: 'label+percent',
              hoverinfo: (hideTooltip ? 'none' : 'label+value') as 'none' | 'label+value'
            }
          ]}
          layout={{
            autosize: true,
            margin: { t: 40, r: 50, l: 50, b: 40 },
            paper_bgcolor: 'transparent',
            plot_bgcolor: 'transparent',
            font: { family: 'JetBrains Mono', size: 10, color: fontColor },
            showlegend: showLegend,
            legend: { font: { color: fontColor } },
            hoverlabel: { bgcolor: isDarkMode ? '#1C1F26' : '#FFFFFF', font: { color: fontColor } }
          }}
          useResizeHandler={true}
          style={{ width: '100%', height: '100%' }}
          config={{ displayModeBar: false }}
        />
      );
    }
    
    return (
      <Plot
        data={[
          {
            x: pTotalData.map(d => d.x),
            y: pTotalData.map(d => d.y),
            type: graphType === 'bar' ? 'bar' : 'scatter',
            mode: (showMarkers ? 'lines+markers' : 'lines') as 'lines' | 'lines+markers',
            name: 'Active Power (MW)',
            hoverinfo: (hideTooltip ? 'none' : 'all') as 'none' | 'all',
            line: { 
              color: '#00A3FF', 
              width: 2,
              shape: (isSmooth ? 'spline' : 'linear') as 'spline' | 'linear'
            },
            marker: { color: '#00A3FF' },
            fill: fillArea || graphType === 'line' ? 'tozeroy' : 'none',
            fillcolor: 'rgba(0,163,255,0.1)'
          },
          ...(graphType !== 'bar' ? [{
            x: freqBusData.map(d => d.x),
            y: freqBusData.map(d => d.y),
            type: 'scatter' as const,
            mode: (showMarkers ? 'lines+markers' : 'lines') as 'lines' | 'lines+markers',
            hoverinfo: (hideTooltip ? 'none' : 'all') as 'none' | 'all',
            name: 'Grid Freq (Hz)',
            yaxis: 'y2',
            line: { 
              color: '#EAB308', 
              width: 1.5,
              shape: (isSmooth ? 'spline' : 'linear') as 'spline' | 'linear'
            }
          }] : [])
        ]}
        layout={{
          autosize: true,
          margin: { t: 10, r: 50, l: 50, b: 30 },
          paper_bgcolor: 'transparent',
          plot_bgcolor: 'transparent',
          font: { family: 'JetBrains Mono', size: 10, color: fontColor },
          xaxis: {
            showgrid: !isGridOff,
            gridcolor: gridColor,
            zerolinecolor: zeroLineColor
          },
          yaxis: {
            title: { text: 'P (MW)' },
            showgrid: !isGridOff,
            gridcolor: gridColor,
            zerolinecolor: zeroLineColor,
            color: '#00A3FF'
          },
          ...(graphType !== 'bar' ? {
            yaxis2: {
              title: { text: 'Freq (Hz)' },
              overlaying: 'y',
              side: 'right',
              showgrid: false,
              color: '#EAB308',
              range: [49.5, 50.5]
            }
          } : {}),
          showlegend: showLegend,
          barmode: graphType === 'bar' ? 'group' : undefined,
          hoverlabel: { bgcolor: isDarkMode ? '#1C1F26' : '#FFFFFF', font: { color: fontColor } }
        }}
        useResizeHandler={true}
        style={{ width: '100%', height: '100%' }}
        config={{ displayModeBar: false }}
      />
    );
  };

  return (
    <section className="flex-1 min-h-0 bg-panel border border-border-v rounded-sm flex flex-col lg:flex-row relative overflow-hidden">
      {/* Graph Section */}
      <div className="flex-1 flex flex-col border-b lg:border-b-0 lg:border-r border-border-v min-w-0">
        <div className="px-3 py-2 border-b border-border-v flex flex-wrap items-center justify-between gap-2 bg-surface/50 shrink-0">
          <div className="font-bold text-[11px] uppercase tracking-wider flex items-center gap-2">
            <Battery size={14} className="text-accent-blue" />
            Daily Evaluation <span className="text-accent-blue opacity-80 pl-1 hidden sm:inline">(Analytical Engine)</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Select value={selectedPlant} onValueChange={setSelectedPlant}>
              <SelectTrigger className="h-7 text-[10px] w-[100px] bg-foreground/5 border-foreground/10 text-foreground focus:ring-0 focus:ring-offset-0">
                <SelectValue placeholder="Select Plant" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="plant1" className="text-[10px]">Plant 1</SelectItem>
                <SelectItem value="plant2" className="text-[10px]">Plant 2</SelectItem>
                {project !== 'SNTL 400' && (
                  <SelectItem value="plant3" className="text-[10px]">Plant 3</SelectItem>
                )}
              </SelectContent>
            </Select>
            <div className="flex gap-1">
              <button 
                onClick={() => setActiveMetric('soc')}
                className={cn("px-3 py-1 rounded-sm text-[10px] font-bold tracking-wider transition-colors border", activeMetric === 'soc' ? "bg-accent-blue text-foreground border-accent-blue" : "bg-foreground/5 border-foreground/10 text-foreground/70 hover:bg-foreground/10")}
              >
                SOC
              </button>
              <button 
                onClick={() => setActiveMetric('power')}
                className={cn("px-3 py-1 rounded-sm text-[10px] font-bold tracking-wider transition-colors border", activeMetric === 'power' ? "bg-accent-blue text-foreground border-accent-blue" : "bg-foreground/5 border-foreground/10 text-foreground/70 hover:bg-foreground/10")}
              >
                POWER
              </button>
            </div>
            <div className="w-px h-4 bg-foreground/10 mx-1 hidden sm:block"></div>
            <Select value={graphType} onValueChange={setGraphType}>
              <SelectTrigger className="h-7 text-[10px] w-24 bg-foreground/5 border-foreground/10 text-foreground focus:ring-0 focus:ring-offset-0 hidden sm:flex">
                <SelectValue placeholder="Graph" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="line" className="text-[10px]">Line Chart</SelectItem>
                <SelectItem value="bar" className="text-[10px]">Bar Chart</SelectItem>
                <SelectItem value="donut" className="text-[10px]">Donut Chart</SelectItem>
                <SelectItem value="pie" className="text-[10px]">Pie Chart</SelectItem>
              </SelectContent>
            </Select>
            <div className="w-px h-3 bg-foreground/10 mx-0.5 hidden sm:block"></div>
            <Select value={timeframe} onValueChange={setTimeframe}>
              <SelectTrigger className="h-7 text-[10px] w-20 bg-foreground/5 border-foreground/10 text-foreground focus:ring-0 focus:ring-offset-0 hidden sm:flex">
                <SelectValue placeholder="Time" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1h" className="text-[10px]">1 Hour</SelectItem>
                <SelectItem value="6h" className="text-[10px]">6 Hours</SelectItem>
                <SelectItem value="12h" className="text-[10px]">12 Hours</SelectItem>
                <SelectItem value="24h" className="text-[10px]">24 Hours</SelectItem>
                <SelectItem value="7d" className="text-[10px]">7 Days</SelectItem>
                <SelectItem value="30d" className="text-[10px]">30 Days</SelectItem>
              </SelectContent>
            </Select>
            <div className="w-px h-3 bg-foreground/10 mx-0.5 hidden sm:block"></div>
            <button 
              onClick={() => setShowCustomization(!showCustomization)}
              className={cn("h-7 px-2 text-[10px] rounded border transition-colors flex items-center gap-1", showCustomization ? "bg-accent-blue/10 border-accent-blue/30 text-accent-blue" : "bg-foreground/5 border-foreground/10 text-foreground/60 hover:text-foreground")}
              title={showCustomization ? "Hide Customization" : "Show Customization"}
            >
              <Sliders size={12} />
              <span className="hidden sm:inline">Customize</span>
            </button>
          </div>
        </div>
        
        <div className="flex-1 grid-overlay relative w-full h-full p-2 min-h-[250px]">
          {renderPlot()}
        </div>
      </div>

      {/* Chart Customization Section */}
      {showCustomization && (
        <div className="w-full lg:w-80 flex flex-col bg-background/50 shrink-0 h-56 lg:h-auto border-t lg:border-t-0 lg:border-l border-border-v overflow-hidden animate-in slide-in-from-right-4 fade-in duration-300">
          <div className="px-3 py-2 border-b border-border-v bg-surface/50 shrink-0 flex items-center justify-between">
            <div className="font-bold text-[11px] uppercase tracking-wider flex items-center gap-2 text-foreground/80">
              <Sliders size={14} className="text-accent-blue" />
              Chart Customization
            </div>
            <button 
              onClick={() => setShowCustomization(false)}
              className="p-1 hover:bg-foreground/10 text-foreground/50 hover:text-foreground rounded transition-colors"
            >
              <X size={12} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2 text-[12px]">
            <div className="flex items-center justify-between p-2 hover:bg-foreground/5 rounded transition-colors border border-transparent hover:border-border-v">
              <span className="font-medium text-foreground/80">Show Grid Lines</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={chartConfig.grid} onChange={() => setChartConfig(prev => ({...prev, grid: !prev.grid}))} />
                <div className="w-7 h-4 bg-foreground/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-accent-blue opacity-80 peer-hover:opacity-100"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between p-2 hover:bg-foreground/5 rounded transition-colors border border-transparent hover:border-border-v">
              <span className="font-medium text-foreground/80">Show Legend</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={chartConfig.legend} onChange={() => setChartConfig(prev => ({...prev, legend: !prev.legend}))} />
                <div className="w-7 h-4 bg-foreground/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-accent-blue opacity-80 peer-hover:opacity-100"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between p-2 hover:bg-foreground/5 rounded transition-colors border border-transparent hover:border-border-v">
              <span className="font-medium text-foreground/80">Smooth Lines</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={chartConfig.smooth} onChange={() => setChartConfig(prev => ({...prev, smooth: !prev.smooth}))} />
                <div className="w-7 h-4 bg-foreground/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-accent-blue opacity-80 peer-hover:opacity-100"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between p-2 hover:bg-foreground/5 rounded transition-colors border border-transparent hover:border-border-v">
              <span className="font-medium text-foreground/80">Show Data Markers</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={chartConfig.markers} onChange={() => setChartConfig(prev => ({...prev, markers: !prev.markers}))} />
                <div className="w-7 h-4 bg-foreground/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-accent-blue opacity-80 peer-hover:opacity-100"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between p-2 hover:bg-foreground/5 rounded transition-colors border border-transparent hover:border-border-v">
              <span className="font-medium text-foreground/80">Fill Chart Area</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={chartConfig.area} onChange={() => setChartConfig(prev => ({...prev, area: !prev.area}))} />
                <div className="w-7 h-4 bg-foreground/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-accent-blue opacity-80 peer-hover:opacity-100"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between p-2 hover:bg-foreground/5 rounded transition-colors border border-transparent hover:border-border-v">
              <span className="font-medium text-foreground/80">Interactive Tooltips</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={chartConfig.tooltip} onChange={() => setChartConfig(prev => ({...prev, tooltip: !prev.tooltip}))} />
                <div className="w-7 h-4 bg-foreground/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-accent-blue opacity-80 peer-hover:opacity-100"></div>
              </label>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function SettingsWindow({ onClose, isMaximized, onToggleMaximize }: { onClose: () => void, isMaximized: boolean, onToggleMaximize: () => void }) {
  const [activeMenu, setActiveMenu] = useState('general');
  const { provider, setProvider, apiKey, setApiKey, connectionStatus, handleConnect, handleDisconnect, systemInstructions, setSystemInstructions, setConnectionStatus, language, setLanguage } = useAIContext();

  return (
    <div className={cn("fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm transition-all animate-in fade-in duration-200", isMaximized ? "p-0" : "")}>
      <div className={cn("bg-panel border border-border-v flex flex-col shadow-2xl overflow-hidden transition-all duration-300", isMaximized ? "w-full h-full rounded-none" : "w-full max-w-3xl h-[500px] rounded-md")}>
        {/* Header */}
        <div className="flex items-center justify-between p-3 border-b border-border-v bg-surface/50 shrink-0">
          <div className="font-bold text-[11px] uppercase tracking-wider flex items-center gap-2">
            <Settings size={14} className="text-foreground/60" />
            System Settings
          </div>
          <div className="flex items-center gap-1">
            <button onClick={onToggleMaximize} className="p-1.5 hover:bg-foreground/10 text-foreground/50 hover:text-foreground rounded transition-colors group relative" title={isMaximized ? "Restore" : "Maximize"}>
              {isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
            <button onClick={onClose} className="p-1.5 hover:bg-red-500/20 text-foreground/50 hover:text-red-500 rounded transition-colors" title="Close">
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 min-h-0 bg-background/30">
          {/* Sidebar */}
          <div className="w-56 border-r border-border-v bg-panel flex flex-col shrink-0 p-2 gap-1 overflow-y-auto">
            <button onClick={() => setActiveMenu('general')} className={cn("p-2 px-3 text-[12px] font-medium text-left border-l-2 transition-colors rounded-sm flex items-center gap-2", activeMenu === 'general' ? "border-accent-blue bg-accent-blue/10 text-foreground" : "border-transparent text-foreground/60 hover:bg-foreground/5 hover:text-foreground")}><Settings size={14} className="opacity-70" /> General Settings</button>
            <button onClick={() => setActiveMenu('data')} className={cn("p-2 px-3 text-[12px] font-medium text-left border-l-2 transition-colors rounded-sm flex items-center gap-2", activeMenu === 'data' ? "border-accent-blue bg-accent-blue/10 text-foreground" : "border-transparent text-foreground/60 hover:bg-foreground/5 hover:text-foreground")}><Download size={14} className="opacity-70" /> Data & Export</button>
            <button onClick={() => setActiveMenu('validation')} className={cn("p-2 px-3 text-[12px] font-medium text-left border-l-2 transition-colors rounded-sm flex items-center gap-2", activeMenu === 'validation' ? "border-accent-blue bg-accent-blue/10 text-foreground" : "border-transparent text-foreground/60 hover:bg-foreground/5 hover:text-foreground")}><CheckCircle2 size={14} className="opacity-70" /> Validation Rules</button>
            <button onClick={() => setActiveMenu('alerts')} className={cn("p-2 px-3 text-[12px] font-medium text-left border-l-2 transition-colors rounded-sm flex items-center gap-2", activeMenu === 'alerts' ? "border-accent-blue bg-accent-blue/10 text-foreground" : "border-transparent text-foreground/60 hover:bg-foreground/5 hover:text-foreground")}><AlertTriangle size={14} className="opacity-70" /> Notifications & Alerts</button>
            <button onClick={() => setActiveMenu('ai')} className={cn("p-2 px-3 text-[12px] font-medium text-left border-l-2 transition-colors rounded-sm flex items-center gap-2", activeMenu === 'ai' ? "border-accent-blue bg-accent-blue/10 text-foreground" : "border-transparent text-foreground/60 hover:bg-foreground/5 hover:text-foreground")}><Bot size={14} className="opacity-70" /> AI Agent Setup</button>
          </div>
          
          {/* Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            {activeMenu === 'general' && (
              <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="space-y-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-widest text-foreground/40 mb-2 border-b border-border-v pb-2 flex items-center gap-2">
                    <Grid2X2 size={12} /> Display Preferences
                  </h3>
                  <div className="flex items-center justify-between bg-surface/50 p-3 rounded border border-border-v">
                    <span className="text-[12px] font-medium">Compact Table Rows</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-8 h-4 bg-foreground/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-accent-blue"></div>
                    </label>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-widest text-foreground/40 mb-2 border-b border-border-v pb-2 flex items-center gap-2">
                    <Activity size={12} /> Dashboard Refresh
                  </h3>
                  <div className="flex items-center justify-between bg-surface/50 p-3 rounded border border-border-v">
                    <div>
                      <div className="text-[12px] font-medium text-foreground">Auto-refresh Dashboard</div>
                      <div className="text-[10px] text-foreground/50 mt-1">Automatically pull new telemetry data</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-8 h-4 bg-foreground/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-green-500"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between bg-surface/30 p-3 rounded border border-border-v">
                    <span className="text-[12px] font-medium opacity-50">Refresh Interval</span>
                    <div className="flex items-center gap-2">
                      <input type="number" defaultValue="30" className="w-14 bg-panel border border-border-v text-[11px] p-1.5 rounded text-center outline-none focus:border-accent-blue opacity-50" disabled />
                      <span className="text-[10px] text-foreground/50">seconds</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {activeMenu === 'data' && (
              <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="space-y-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-widest text-foreground/40 mb-2 border-b border-border-v pb-2 flex items-center gap-2">
                    <Download size={12} /> Export Configuration
                  </h3>
                  <div className="flex items-center justify-between bg-surface/50 p-3 rounded border border-border-v">
                    <span className="text-[12px] font-medium">Default Export Format</span>
                    <Select defaultValue="xlsx">
                      <SelectTrigger className="w-36 h-8 text-[11px] bg-panel border-border-v">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="xlsx" className="text-[11px]">Excel (.xlsx)</SelectItem>
                        <SelectItem value="csv" className="text-[11px]">Raw Text (.csv)</SelectItem>
                        <SelectItem value="json" className="text-[11px]">JSON Payload (.json)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between bg-surface/50 p-3 rounded border border-border-v">
                    <span className="text-[12px] font-medium">Include Metadata Headers</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-8 h-4 bg-foreground/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-accent-blue"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}
            
            {activeMenu === 'validation' && (
              <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="space-y-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-widest text-foreground/40 mb-2 border-b border-border-v pb-2 flex items-center gap-2">
                    <CheckCircle2 size={12} /> Audit Engine Rules
                  </h3>
                  <div className="flex flex-col gap-2 bg-surface/50 p-3 rounded border border-red-500/20">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-medium text-red-100">Strict Validation Mode</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-8 h-4 bg-foreground/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-red-500"></div>
                      </label>
                    </div>
                    <p className="text-[10px] text-foreground/60 leading-relaxed font-mono">When enabled, any minor schema variations or missing optional fields will cause a complete file rejection. Use only for critical compliance reports.</p>
                  </div>
                </div>
              </div>
            )}
            
            {activeMenu === 'alerts' && (
              <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-right-4 duration-300">
                 <div className="space-y-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-widest text-foreground/40 mb-2 border-b border-border-v pb-2 flex items-center gap-2">
                    <AlertTriangle size={12} /> Alert Thresholds
                  </h3>
                  <div className="flex items-center justify-between bg-surface/50 p-3 rounded border border-border-v">
                    <span className="text-[12px] font-medium">Warning Tolerance</span>
                    <div className="flex items-center gap-3">
                       <input type="range" min="0" max="100" defaultValue="15" className="w-32 h-1 bg-foreground/20 rounded-lg appearance-none cursor-pointer accent-yellow-500" />
                       <span className="text-[11px] font-mono w-8 text-right text-foreground/60">15%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between bg-surface/50 p-3 rounded border border-border-v">
                    <div>
                      <div className="text-[12px] font-medium">Sound Alerts on Rejection</div>
                      <div className="text-[10px] text-foreground/50 mt-1">Play an audible chime when files fail validation</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-8 h-4 bg-foreground/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-accent-blue"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}
            
            {activeMenu === 'ai' && (
              <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <h3 className="text-[11px] font-bold uppercase tracking-widest text-foreground/40 mb-2 border-b border-border-v pb-2 flex items-center gap-2">
                        <Cpu size={12} /> LLM Provider
                      </h3>
                      <div className="flex bg-surface/50 rounded border border-border-v p-1 overflow-x-auto scrollbar-none">
                        <button 
                          onClick={() => setProvider('gemini')}
                          className={cn("px-4 py-1.5 rounded transition-colors flex items-center justify-center gap-1 text-[12px] whitespace-nowrap", provider === 'gemini' ? "bg-accent-blue/10 text-accent-blue font-medium" : "text-foreground/60 hover:text-foreground")}
                        >
                          Gemini
                        </button>
                        <button 
                          onClick={() => setProvider('chatgpt')}
                          className={cn("px-4 py-1.5 rounded transition-colors flex items-center justify-center gap-1 text-[12px] whitespace-nowrap", provider === 'chatgpt' ? "bg-green-500/10 text-green-500 font-medium" : "text-foreground/60 hover:text-foreground")}
                        >
                          ChatGPT
                        </button>
                        <button 
                          onClick={() => setProvider('claude')}
                          className={cn("px-4 py-1.5 rounded transition-colors flex items-center justify-center gap-1 text-[12px] whitespace-nowrap", provider === 'claude' ? "bg-orange-500/10 text-orange-500 font-medium" : "text-foreground/60 hover:text-foreground")}
                        >
                          Claude
                        </button>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h3 className="text-[11px] font-bold uppercase tracking-widest text-foreground/40 mb-2 border-b border-border-v pb-2 flex items-center gap-2">
                        Language Mode
                      </h3>
                      <div className="flex bg-surface/50 rounded border border-border-v p-1">
                         <button 
                           onClick={() => setLanguage('English')}
                           className={cn("flex-1 px-4 py-1.5 rounded transition-colors text-[12px]", language === 'English' ? "bg-accent-blue/10 text-accent-blue font-medium" : "text-foreground/60 hover:text-foreground")}
                         >
                           English
                         </button>
                         <button 
                           onClick={() => setLanguage('Khmer')}
                           className={cn("flex-1 px-4 py-1.5 rounded transition-colors text-[12px] font-khmer", language === 'Khmer' ? "bg-accent-blue/10 text-accent-blue font-medium" : "text-foreground/60 hover:text-foreground")}
                         >
                           ខ្មែរ
                         </button>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-widest text-foreground/40 mb-2 border-b border-border-v pb-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2"><Key size={12} /> API Access</div>
                    <div className="flex items-center gap-1">
                      {connectionStatus === 'connected' && <span className="flex items-center gap-1 text-[10px] uppercase font-mono tracking-widest text-green-500"><span className="h-1.5 w-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span> Connected</span>}
                      {connectionStatus === 'error' && <span className="flex items-center gap-1 text-[10px] uppercase font-mono tracking-widest text-red-500"><span className="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span> Error</span>}
                      {connectionStatus === 'connecting' && <span className="flex items-center gap-1 text-[10px] uppercase font-mono tracking-widest text-yellow-500"><span className="h-1.5 w-1.5 rounded-full bg-yellow-500 animate-pulse"></span> Connecting</span>}
                      {connectionStatus === 'disconnected' && <span className="flex items-center gap-1 text-[10px] uppercase font-mono tracking-widest text-foreground/40"><span className="h-1.5 w-1.5 rounded-full bg-foreground/20"></span> Disconnected</span>}
                    </div>
                  </h3>
                  <div className="flex gap-2">
                    <input 
                      type="password" 
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder="Leave blank to use default process.env variable..."
                      className="flex-1 h-9 bg-surface/50 border border-border-v rounded px-3 text-[12px] font-mono focus:outline-none focus:border-accent-blue/50 transition-colors"
                    />
                    {connectionStatus === 'connected' ? (
                      <button 
                        onClick={handleDisconnect}
                        className="h-9 px-4 bg-red-500/10 border border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white rounded text-[12px] font-medium transition-colors shrink-0"
                      >
                        Disconnect
                      </button>
                    ) : (
                      <button 
                        onClick={handleConnect}
                        disabled={connectionStatus === 'connecting'}
                        className="h-9 px-4 bg-accent-blue/10 border border-accent-blue/30 text-accent-blue hover:bg-accent-blue hover:text-white rounded text-[12px] font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                      >
                        {connectionStatus === 'connecting' ? 'Connecting...' : 'Test Connection'}
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-widest text-foreground/40 mb-2 border-b border-border-v pb-2 flex items-center gap-2">
                    <Sparkles size={12} /> System Instructions
                  </h3>
                  <p className="text-[11px] text-foreground/60 leading-relaxed max-w-2xl">
                    Configure the base persona and analysis rules for the AI Agent. This directs how the AI interprets telemetry data and answers queries.
                  </p>
                  <textarea 
                    value={systemInstructions}
                    onChange={(e) => setSystemInstructions(e.target.value)}
                    className="w-full h-32 bg-surface/50 border border-border-v rounded p-3 text-[12px] font-mono focus:outline-none focus:border-accent-blue/50 transition-colors resize-none"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}