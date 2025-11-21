import React, { useState, useEffect } from 'react';
import { IoTProvider, useIoT } from './context/IoTContext';
import Login from './components/Login';
import DeviceCard from './components/DeviceCard';
import HistoryChart from './components/HistoryChart';
import AutomationPanel from './components/AutomationPanel';
import AIPrediction from './components/AIPrediction';
import { 
  LayoutDashboard, 
  Activity, 
  Thermometer, 
  Droplets, 
  Wind, 
  LogOut, 
  Play, 
  Pause, 
  Zap 
} from 'lucide-react';

const Dashboard: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const { 
    devices, 
    currentSensorData, 
    isSimulationRunning, 
    toggleSimulation 
  } = useIoT();

  const totalPower = devices.reduce((acc, d) => acc + (d.isOn ? d.powerUsageWatts : 0), 0);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 border-r border-slate-800 p-6 flex flex-col">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">Nexus IoT</span>
        </div>

        <nav className="flex-1 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-indigo-600/10 text-indigo-400 border border-indigo-600/20 rounded-xl font-medium">
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-slate-800 rounded-xl transition-colors">
            <Activity className="w-5 h-5" />
            Analytics
          </button>
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-800">
          <div className="flex items-center justify-between mb-4">
             <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Simulation</span>
             <button 
                onClick={toggleSimulation}
                className={`p-2 rounded-full ${isSimulationRunning ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}
                title={isSimulationRunning ? "Pause Simulation" : "Resume Simulation"}
             >
                {isSimulationRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
             </button>
          </div>
          <button onClick={onLogout} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 transition-colors">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto h-screen">
        
        {/* Header Stats */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Overview</h1>
            <p className="text-slate-400">Welcome back, Admin</p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <div className="flex items-center gap-3 bg-slate-900 p-3 rounded-xl border border-slate-800 min-w-[140px]">
              <div className="p-2 bg-orange-500/10 rounded-lg">
                <Thermometer className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Avg Temp</p>
                <p className="text-lg font-bold text-slate-100">{currentSensorData.temperature}°C</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 bg-slate-900 p-3 rounded-xl border border-slate-800 min-w-[140px]">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Droplets className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Humidity</p>
                <p className="text-lg font-bold text-slate-100">{currentSensorData.humidity}%</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-slate-900 p-3 rounded-xl border border-slate-800 min-w-[140px]">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <Wind className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Total Load</p>
                <p className="text-lg font-bold text-slate-100">{totalPower} W</p>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (Charts & Devices) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Chart Section */}
            <section className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-white">Environmental History</h2>
                <div className="flex items-center gap-2">
                   <div className="flex items-center gap-1 text-xs text-slate-400">
                      <span className="w-2 h-2 rounded-full bg-indigo-400"></span> Temp
                   </div>
                   <div className="flex items-center gap-1 text-xs text-slate-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Hum
                   </div>
                </div>
              </div>
              <HistoryChart />
            </section>

            {/* Devices Grid */}
            <section>
              <h2 className="text-lg font-semibold text-white mb-4">Smart Devices</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {devices.map(device => (
                  <DeviceCard key={device.id} device={device} />
                ))}
              </div>
            </section>

          </div>

          {/* Right Column (AI & Automation) */}
          <div className="space-y-8">
            <AIPrediction />
            <AutomationPanel />
            
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <h3 className="text-white font-medium mb-2">System Status</h3>
                <div className="space-y-2 text-sm text-slate-400">
                    <div className="flex justify-between">
                        <span>MQTT Broker</span>
                        <span className="text-green-400">Connected (Simulated)</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Firebase Sync</span>
                        <span className="text-green-400">Active</span>
                    </div>
                    <div className="flex justify-between">
                        <span>API Latency</span>
                        <span>24ms</span>
                    </div>
                </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Simple session check
  useEffect(() => {
    const session = localStorage.getItem('nexus_session');
    if (session) setIsLoggedIn(true);
  }, []);

  const handleLogin = () => {
    localStorage.setItem('nexus_session', 'true');
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('nexus_session');
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <IoTProvider>
      <Dashboard onLogout={handleLogout} />
    </IoTProvider>
  );
};

export default App;