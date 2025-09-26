import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Activity, 
  AlertCircle, 
  Play, 
  Square, 
  RotateCcw,
  ArrowRight,
  Search,
  Filter,
  CheckCircle,
  Clock,
  XCircle,
  Zap,
  Monitor,
  Cpu,
  Database,
  Network,
  Shield
} from 'lucide-react';

interface ActivityItem {
  id: string;
  action: string;
  timestamp: string;
  status: 'success' | 'pending' | 'error';
}

interface ErrorItem {
  id: string;
  description: string;
  timestamp: string;
  severity: 'high' | 'medium' | 'low';
  suggestedFix: string;
}

interface FlowStage {
  name: string;
  status: 'success' | 'pending' | 'error';
  timestamp: string;
  icon: any;
}

type Page = 'home' | 'dataflow' | 'errors';
type AssistantStatus = 'active' | 'idle' | 'error';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [assistantStatus, setAssistantStatus] = useState<AssistantStatus>('active');
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  const recentActivities: ActivityItem[] = [
    { id: '1', action: 'Neural network initialized', timestamp: '2 minutes ago', status: 'success' },
    { id: '2', action: 'Quantum processing active', timestamp: '5 minutes ago', status: 'success' },
    { id: '3', action: 'Data stream analyzing', timestamp: '8 minutes ago', status: 'pending' },
    { id: '4', action: 'Security breach detected', timestamp: '12 minutes ago', status: 'error' },
  ];

  const flowStages: FlowStage[] = [
    { name: 'Input', status: 'success', timestamp: '10:30 AM', icon: Database },
    { name: 'Processing', status: 'success', timestamp: '10:31 AM', icon: Cpu },
    { name: 'Neural Net', status: 'pending', timestamp: '10:32 AM', icon: Network },
    { name: 'Output', status: 'pending', timestamp: '--', icon: Shield },
  ];

  const errorLogs: ErrorItem[] = [
    { id: 'ERR_001', description: 'Quantum entanglement failure', timestamp: '10:25 AM', severity: 'high', suggestedFix: 'Recalibrate quantum matrix' },
    { id: 'ERR_002', description: 'Neural pathway timeout', timestamp: '10:27 AM', severity: 'medium', suggestedFix: 'Restart synaptic processes' },
    { id: 'ERR_003', description: 'Data packet corruption', timestamp: '10:29 AM', severity: 'low', suggestedFix: 'Verify encryption protocols' },
    { id: 'ERR_004', description: 'Firewall breach attempt', timestamp: '10:20 AM', severity: 'high', suggestedFix: 'Activate defense protocols' },
    { id: 'ERR_005', description: 'Memory core overload', timestamp: '10:15 AM', severity: 'medium', suggestedFix: 'Optimize memory allocation' },
  ];

  const filteredErrors = errorLogs.filter(error => {
    const matchesSearch = error.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         error.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = severityFilter === 'all' || error.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

  const getStatusColor = (status: AssistantStatus) => {
    switch (status) {
      case 'active': return 'from-cyan-400 via-blue-500 to-purple-600';
      case 'idle': return 'from-yellow-400 via-orange-500 to-red-500';
      case 'error': return 'from-red-500 via-pink-500 to-purple-600';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-500/30 text-red-300 border-red-400/50 shadow-red-500/25';
      case 'medium': return 'bg-orange-500/30 text-orange-300 border-orange-400/50 shadow-orange-500/25';
      case 'low': return 'bg-yellow-500/30 text-yellow-300 border-yellow-400/50 shadow-yellow-500/25';
      default: return 'bg-gray-500/30 text-gray-300 border-gray-400/50 shadow-gray-500/25';
    }
  };

  const getFlowStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="w-6 h-6 text-cyan-400" />;
      case 'pending': return <Clock className="w-6 h-6 text-yellow-400 animate-pulse" />;
      case 'error': return <XCircle className="w-6 h-6 text-red-400" />;
    }
  };

  const NavButton = ({ page, icon: Icon, label }: { page: Page; icon: any; label: string }) => (
    <button
      onClick={() => setCurrentPage(page)}
      className={`group relative flex flex-col items-center justify-center p-4 rounded-2xl transition-all duration-500 transform hover:scale-110 ${
        currentPage === page
          ? 'bg-gradient-to-r from-cyan-500/30 via-blue-500/30 to-purple-500/30 text-cyan-300 shadow-2xl shadow-cyan-500/30 border border-cyan-400/50'
          : 'text-gray-400 hover:text-cyan-300 hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-purple-500/10 hover:shadow-lg hover:shadow-cyan-500/20'
      }`}
    >
      <div className={`p-2 rounded-xl mb-2 transition-all duration-300 ${
        currentPage === page 
          ? 'bg-gradient-to-r from-cyan-400 to-blue-500 shadow-lg shadow-cyan-500/50' 
          : 'group-hover:bg-gradient-to-r group-hover:from-cyan-500/20 group-hover:to-purple-500/20'
      }`}>
        <Icon className={`w-5 h-5 ${currentPage === page ? 'text-black' : ''}`} />
      </div>
      <span className="text-xs font-bold tracking-wider uppercase">{label}</span>
      {currentPage === page && (
        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
      )}
    </button>
  );

  const HomePage = () => (
    <div className="space-y-8">
      <div className="text-center mb-12 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 blur-3xl rounded-full"></div>
        <h1 className="relative text-4xl md:text-6xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-4 tracking-wider">
          NEXUS AI
        </h1>
        <p className="text-cyan-300 text-lg font-medium tracking-wide">QUANTUM NEURAL INTERFACE</p>
        <div className="mt-4 flex justify-center">
          <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-full"></div>
        </div>
      </div>

      {/* 3D Status Cube */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 to-purple-500/30 blur-xl rounded-3xl"></div>
        <div className="relative bg-black/40 backdrop-blur-2xl rounded-3xl p-8 border border-cyan-400/30 shadow-2xl shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all duration-500">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-cyan-300 tracking-wide">SYSTEM STATUS</h2>
            <div className="relative">
              {/* 3D Cube Effect */}
              <div className={`relative w-16 h-16 transform-gpu transition-all duration-1000 hover:rotate-y-180 preserve-3d`}>
                <div className={`absolute inset-0 bg-gradient-to-r ${getStatusColor(assistantStatus)} rounded-xl shadow-2xl border border-white/20 transform rotateY-0`}>
                  <Monitor className="w-8 h-8 text-black m-4" />
                </div>
                <div className={`absolute inset-0 bg-gradient-to-r ${getStatusColor(assistantStatus)} rounded-xl shadow-2xl border border-white/20 transform rotateY-180`}>
                  <Zap className="w-8 h-8 text-black m-4" />
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${getStatusColor(assistantStatus)} animate-pulse shadow-lg`}></div>
            <span className="text-2xl font-bold text-white uppercase tracking-widest">{assistantStatus}</span>
            <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
              <div className={`h-full bg-gradient-to-r ${getStatusColor(assistantStatus)} animate-pulse`} style={{ width: assistantStatus === 'active' ? '100%' : assistantStatus === 'idle' ? '60%' : '20%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Neural Activities */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl rounded-3xl"></div>
        <div className="relative bg-black/40 backdrop-blur-2xl rounded-3xl p-8 border border-blue-400/30 shadow-2xl shadow-blue-500/20">
          <h2 className="text-2xl font-bold text-blue-300 mb-6 tracking-wide">NEURAL ACTIVITIES</h2>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={activity.id} className="group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-1000"></div>
                <div className="relative flex items-center space-x-4 p-4 rounded-xl bg-gradient-to-r from-gray-900/50 to-black/50 border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20">
                  <div className={`w-3 h-3 rounded-full ${
                    activity.status === 'success' ? 'bg-gradient-to-r from-green-400 to-cyan-400 shadow-lg shadow-green-500/50' :
                    activity.status === 'pending' ? 'bg-gradient-to-r from-yellow-400 to-orange-400 animate-pulse shadow-lg shadow-yellow-500/50' :
                    'bg-gradient-to-r from-red-400 to-pink-400 shadow-lg shadow-red-500/50'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-white font-semibold tracking-wide">{activity.action}</p>
                    <p className="text-gray-400 text-sm">{activity.timestamp}</p>
                  </div>
                  <div className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3D Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button className="group relative overflow-hidden bg-gradient-to-r from-green-500 via-cyan-500 to-blue-500 hover:from-green-400 hover:via-cyan-400 hover:to-blue-400 text-black font-bold py-6 px-8 rounded-2xl shadow-2xl shadow-green-500/30 transition-all duration-500 transform hover:scale-105 hover:shadow-green-500/50 hover:-translate-y-2">
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
          <div className="relative flex flex-col items-center">
            <Play className="w-8 h-8 mb-3 transform group-hover:scale-110 transition-transform duration-300" />
            <span className="text-lg tracking-wider">INITIALIZE</span>
          </div>
        </button>
        
        <button className="group relative overflow-hidden bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 hover:from-red-400 hover:via-pink-400 hover:to-purple-400 text-white font-bold py-6 px-8 rounded-2xl shadow-2xl shadow-red-500/30 transition-all duration-500 transform hover:scale-105 hover:shadow-red-500/50 hover:-translate-y-2">
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
          <div className="relative flex flex-col items-center">
            <Square className="w-8 h-8 mb-3 transform group-hover:scale-110 transition-transform duration-300" />
            <span className="text-lg tracking-wider">TERMINATE</span>
          </div>
        </button>
        
        <button className="group relative overflow-hidden bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 hover:from-purple-400 hover:via-blue-400 hover:to-cyan-400 text-white font-bold py-6 px-8 rounded-2xl shadow-2xl shadow-purple-500/30 transition-all duration-500 transform hover:scale-105 hover:shadow-purple-500/50 hover:-translate-y-2">
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
          <div className="relative flex flex-col items-center">
            <RotateCcw className="w-8 h-8 mb-3 transform group-hover:scale-110 group-hover:rotate-180 transition-all duration-500" />
            <span className="text-lg tracking-wider">REBOOT</span>
          </div>
        </button>
      </div>
    </div>
  );

  const DataFlowPage = () => (
    <div className="space-y-8">
      <div className="text-center mb-12 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 blur-3xl rounded-full"></div>
        <h1 className="relative text-4xl md:text-6xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 tracking-wider">
          DATA MATRIX
        </h1>
        <p className="text-purple-300 text-lg font-medium tracking-wide">QUANTUM FLOW VISUALIZATION</p>
      </div>

      {/* 3D Flow Pipeline */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-2xl rounded-3xl"></div>
        <div className="relative bg-black/40 backdrop-blur-2xl rounded-3xl p-8 border border-cyan-400/30 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {flowStages.map((stage, index) => (
              <React.Fragment key={stage.name}>
                <div className="group relative">
                  {/* 3D Card Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 to-purple-500/30 blur-lg rounded-2xl transform translate-x-2 translate-y-2"></div>
                  <div className="relative bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl rounded-2xl p-6 border border-cyan-400/50 shadow-2xl hover:shadow-cyan-500/40 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${
                        stage.status === 'success' ? 'from-green-400 to-cyan-400' :
                        stage.status === 'pending' ? 'from-yellow-400 to-orange-400' :
                        'from-red-400 to-pink-400'
                      } shadow-lg`}>
                        <stage.icon className="w-6 h-6 text-black" />
                      </div>
                      {getFlowStatusIcon(stage.status)}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 tracking-wide">{stage.name}</h3>
                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold border shadow-lg ${
                      stage.status === 'success' ? 'bg-green-500/30 text-green-300 border-green-400/50' :
                      stage.status === 'pending' ? 'bg-yellow-500/30 text-yellow-300 border-yellow-400/50 animate-pulse' :
                      'bg-red-500/30 text-red-300 border-red-400/50'
                    }`}>
                      {stage.status.toUpperCase()}
                    </div>
                    <p className="text-gray-400 text-sm mt-3 font-mono">{stage.timestamp}</p>
                  </div>
                </div>
                {index < flowStages.length - 1 && (
                  <div className="hidden md:flex items-center justify-center">
                    <div className="relative">
                      <ArrowRight className="w-8 h-8 text-cyan-400 animate-pulse" />
                      <div className="absolute inset-0 bg-cyan-400/20 blur-lg rounded-full animate-ping"></div>
                    </div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Quantum Progress */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-xl rounded-3xl"></div>
        <div className="relative bg-black/40 backdrop-blur-2xl rounded-3xl p-8 border border-purple-400/30 shadow-2xl">
          <h2 className="text-2xl font-bold text-purple-300 mb-6 tracking-wide">QUANTUM PROCESSING</h2>
          <div className="relative">
            <div className="w-full bg-gray-800/50 rounded-full h-4 overflow-hidden border border-gray-600/50">
              <div className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full transition-all duration-2000 ease-out animate-pulse shadow-lg shadow-cyan-500/50" style={{ width: '75%' }}></div>
            </div>
            <div className="flex justify-between mt-4">
              <p className="text-cyan-300 font-mono text-sm">PROCESSING: NEURAL INFERENCE</p>
              <p className="text-purple-300 font-mono text-sm font-bold">75% COMPLETE</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ErrorLogsPage = () => (
    <div className="space-y-8">
      <div className="text-center mb-12 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-orange-500/20 to-yellow-500/20 blur-3xl rounded-full"></div>
        <h1 className="relative text-4xl md:text-6xl font-black bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent mb-4 tracking-wider">
          ERROR MATRIX
        </h1>
        <p className="text-red-300 text-lg font-medium tracking-wide">SYSTEM ANOMALY DETECTION</p>
      </div>

      {/* Critical Alert */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/30 to-pink-500/30 blur-xl rounded-3xl animate-pulse"></div>
        <div className="relative bg-gradient-to-r from-red-900/40 to-black/40 backdrop-blur-2xl rounded-3xl p-8 border border-red-400/50 shadow-2xl shadow-red-500/30">
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl shadow-lg shadow-red-500/50 animate-pulse">
              <AlertCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-red-300 tracking-wide">CRITICAL ALERT</h2>
          </div>
          <div className="space-y-3">
            <p className="text-white font-bold text-xl">{errorLogs[0].id} - {errorLogs[0].description}</p>
            <p className="text-red-200 text-lg">SOLUTION: {errorLogs[0].suggestedFix}</p>
            <p className="text-gray-400 font-mono">{errorLogs[0].timestamp}</p>
          </div>
        </div>
      </div>

      {/* Search Interface */}
      <div className="flex flex-col md:flex-row gap-6">
        <div className="relative flex-1 group">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-lg rounded-2xl"></div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-cyan-400" />
            <input
              type="text"
              placeholder="SEARCH ANOMALIES..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-black/40 border border-cyan-400/50 rounded-2xl pl-12 pr-6 py-4 text-white placeholder-cyan-300/50 focus:outline-none focus:border-cyan-400 focus:shadow-lg focus:shadow-cyan-500/25 transition-all duration-300 font-mono tracking-wide"
            />
          </div>
        </div>
        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value as any)}
          className="bg-black/40 border border-purple-400/50 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-purple-400 focus:shadow-lg focus:shadow-purple-500/25 transition-all duration-300 font-mono tracking-wide"
        >
          <option value="all">ALL THREATS</option>
          <option value="high">HIGH PRIORITY</option>
          <option value="medium">MEDIUM PRIORITY</option>
          <option value="low">LOW PRIORITY</option>
        </select>
      </div>

      {/* Error Grid */}
      <div className="grid gap-6">
        {filteredErrors.map((error, index) => (
          <div key={error.id} className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-500/10 to-transparent blur-lg rounded-2xl"></div>
            <div className="relative bg-black/40 backdrop-blur-2xl rounded-2xl p-6 border border-gray-600/50 shadow-xl hover:shadow-2xl hover:border-cyan-400/50 transition-all duration-500 transform hover:-translate-y-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-3">
                    <span className="font-mono text-cyan-400 font-bold text-lg tracking-wider">{error.id}</span>
                    <span className={`px-4 py-2 rounded-full text-xs font-bold border shadow-lg ${getSeverityColor(error.severity)} tracking-wider`}>
                      {error.severity.toUpperCase()} THREAT
                    </span>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2 tracking-wide">{error.description}</h3>
                  <p className="text-gray-300 mb-2 text-lg">SOLUTION: {error.suggestedFix}</p>
                  <p className="text-gray-500 font-mono text-sm">{error.timestamp}</p>
                </div>
                <div className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110">
                  <Shield className="w-8 h-8" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `
          linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px'
      }}></div>

      {/* Main Content */}
      <div className="relative z-10 pb-24 md:pb-8">
        <div className="container mx-auto px-6 py-8">
          {currentPage === 'home' && <HomePage />}
          {currentPage === 'dataflow' && <DataFlowPage />}
          {currentPage === 'errors' && <ErrorLogsPage />}
        </div>
      </div>

      {/* Futuristic Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-20">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent backdrop-blur-xl"></div>
          <div className="relative container mx-auto px-6">
            <nav className="flex justify-center space-x-8 py-6">
              <NavButton page="home" icon={Home} label="Home" />
              <NavButton page="dataflow" icon={Activity} label="Matrix" />
              <NavButton page="errors" icon={AlertCircle} label="Threats" />
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;