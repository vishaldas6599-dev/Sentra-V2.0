import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, 
  Wifi, 
  Radio, 
  Settings, 
  CheckCircle2, 
  Box, 
  ArrowRight,
  Database,
  Grid
} from 'lucide-react';
import { ThreeScene } from '../components/ThreeScene';
import { TelemetrySandbox } from '../components/TelemetrySandbox';
import { PageRoute } from '../types';

const PRODUCT_CATEGORIES = [
  {
    id: 'data-loggers',
    name: 'Wireless Data Acquisition',
    description: 'Rugged, long-range data logging devices that connect to concrete and steel gauges to record performance telemetry.',
    items: [
      {
        name: 'Vibrating Wire Sensor Logger',
        descr: 'Super-accurate logger that connects directly to vibrating wire concrete strain sensors.',
        uptime: '99.99%',
        battery: '10 Years Use',
        frequency: 'LoRa / NB-IoT'
      },
      {
        name: 'Central Data Logger',
        descr: 'Heavy-duty digital data logger that streams telemetry from multiple sensors simultaneously.',
        uptime: '99.98%',
        battery: '8 Years Use',
        frequency: 'Thread / Cellular'
      },
      {
        name: 'Analog Cable Adapter',
        descr: 'Converts signals from analog concrete gauges and load cells into digital data.',
        uptime: '99.99%',
        battery: '7 Years Use',
        frequency: 'Sub-Ghz Wireless'
      },
      {
        name: 'Compact Slab Sensor',
        descr: 'Tiny logging module designed to fit inside hard-to-reach floor layouts and beams.',
        uptime: '100%',
        battery: '5 Years Use',
        frequency: 'NB-IoT'
      }
    ]
  },
  {
    id: 'wireless-sensors',
    name: 'Wireless Sensors Protocols',
    description: 'Independent, wireless sensors designed to track tilt, vibration, and displacement with zero cabling required.',
    items: [
      {
        name: 'Digital Inclinometer Node',
        descr: 'Extremely sensitive tiltmeter that tracks angle shifts of support structures.',
        uptime: '100%',
        battery: '12 Years Use',
        frequency: 'LoRa/Thread'
      },
      {
        name: 'Impact Alarm Sensor',
        descr: 'Triggers instant alerts if the structure experiences sudden shock forces or collisions.',
        uptime: '99.99%',
        battery: '8 Years Use',
        frequency: 'NB-IoT Cellular'
      },
      {
        name: 'Smart Vibration Meter',
        descr: 'Triaxial seismic accelerometer measuring dynamic structure motions.',
        uptime: '99.98%',
        battery: '6 Years Use',
        frequency: 'Cellular'
      },
      {
        name: 'Laser Range Sensor',
        descr: 'Combined tilt angle and distance laser that spots structural deformation.',
        uptime: '99.99%',
        battery: '10 Years Use',
        frequency: 'LoRaWAN Mesh'
      }
    ]
  },
  {
    id: 'core-comms',
    name: 'Core Communications',
    description: 'Secure networking hubs that routing encrypted data from your field sensors straight to your dashboard.',
    items: [
      {
        name: 'Central Wireless Gateway',
        descr: 'Base station router that connects up to 500 sensors to the internet.',
        uptime: '100%',
        battery: 'Mains Powered',
        frequency: '5G / Ethernet Backhaul'
      },
      {
        name: 'Wireless Signal Repeater',
        descr: 'Wireless router that extends the communication range inside tunnels and remote areas.',
        uptime: '100%',
        battery: 'Solar Integrated',
        frequency: 'LoRa Sub-Ghz'
      },
      {
        name: 'In-Tunnel Mesh Router',
        descr: 'Fast, rugged mesh router that links internal sensors inside deep tunnels.',
        uptime: '99.99%',
        battery: 'Mains / Solar',
        frequency: 'IPv6 Thread Mesh'
      }
    ]
  },
  {
    id: 'wired-sensors',
    name: 'Wired Dynamic Sensors',
    description: 'Traditional heavy-gauge strain, displacement, and temperature sensors that hardwire into our data loggers.',
    items: [
      {
        name: 'Concrete Stress Sensor',
        descr: 'Measures compression loads and stress inside steel columns or concrete pillars.',
        uptime: 'Passive Element',
        battery: 'Powered by Logger',
        frequency: 'Direct Wired Gland'
      },
      {
        name: 'High-Frequency Shock Sensor',
        descr: 'Measures sudden vibrations and impacts on concrete bridge deck supports.',
        uptime: 'Passive Element',
        battery: 'Powered by Logger',
        frequency: 'Direct Coaxial, BNC'
      }
    ]
  }
];

interface ProductsViewProps {
  onNavigate: (page: PageRoute) => void;
}

export function ProductsView({ onNavigate }: ProductsViewProps) {
  const [activeCategoryId, setActiveCategoryId] = useState('data-loggers');
  const [selectedItemName, setSelectedItemName] = useState('Vibrating Wire Sensor Logger');

  // Automatically highlight the first product of the category when it is selected
  useEffect(() => {
    const category = PRODUCT_CATEGORIES.find(c => c.id === activeCategoryId);
    const firstItem = category?.items[0];
    if (firstItem) {
      setSelectedItemName(firstItem.name);
    }
  }, [activeCategoryId]);

  const currentCategory = PRODUCT_CATEGORIES.find(c => c.id === activeCategoryId) || PRODUCT_CATEGORIES[0];
  const selectedProductItem = currentCategory.items.find(i => i.name === selectedItemName) || currentCategory.items[0];

  const handleCategoryChange = (id: string) => {
    setActiveCategoryId(id);
  };

  return (
    <div className="space-y-16">
      
      {/* Header */}
      <div className="max-w-5xl space-y-6">
        <div className="inline-flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b] shrink-0" />
          <span className="text-amber-500 font-mono text-xs tracking-[0.2em] uppercase font-bold">
            Robust Field Hardware
          </span>
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight text-glow-headline leading-none">
          Professional Sensing Equipment
        </h1>
        
        <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-sans font-light border-l-2 border-amber-500/30 pl-6">
          Our heavy-duty monitoring devices are built to withstand extreme weather, floods, and structural shifts. Choose a category below to view device details, battery runtime, and live 3D models.
        </p>
      </div>

      {/* Tab Selectors */}
      <div className="flex bg-slate-900/50 backdrop-blur-md border border-slate-800 p-2 rounded-2xl max-w-4xl mx-auto flex-col sm:flex-row gap-2">
        {PRODUCT_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryChange(cat.id)}
            className={`flex-1 text-center py-3.5 px-4 text-xs uppercase font-mono tracking-widest rounded-xl transition-all focus:outline-none cursor-pointer ${
              activeCategoryId === cat.id 
                ? 'bg-amber-600 text-white font-extrabold shadow-[0_4px_20px_rgba(245,158,11,0.25)]' 
                : 'text-slate-400 hover:text-amber-500'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Split Interactive Blueprint and 3D Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Left Side: Category details & specific products listing */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono text-amber-500 uppercase tracking-widest block font-bold">Category Scope</span>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-white uppercase tracking-tight leading-none">{currentCategory.name}</h3>
              <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed pt-1">{currentCategory.description}</p>
            </div>

            {/* List of Specific Items in category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentCategory.items.map((item) => (
                <button
                  key={item.name}
                  onClick={() => setSelectedItemName(item.name)}
                  className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all font-mono focus:outline-none cursor-pointer ${
                    selectedItemName === item.name 
                      ? 'bg-amber-500/10 border-amber-500/35 shadow-[0_0_15px_rgba(245,158,11,0.05)]' 
                      : 'bg-transparent border-slate-800/80 hover:border-slate-800 hover:bg-slate-900/10'
                  }`}
                >
                  <div className="space-y-1">
                    <span className={`text-sm font-bold uppercase block ${selectedItemName === item.name ? 'text-amber-500 font-black' : 'text-white'}`}>
                      {item.name}
                    </span>
                    <p className="text-xs sm:text-sm font-sans text-slate-400 leading-relaxed pt-1">
                      {item.descr}
                    </p>
                  </div>
                  
                  <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-800 text-xs text-slate-500">
                    <span>UPTIME: {item.uptime}</span>
                    <span>{item.frequency}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 border border-slate-800 bg-slate-900/20 backdrop-blur-md rounded-2xl flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 animate-pulse" />
            <span className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans font-light">
              All sensors and data controllers are fully waterproof with an IP68 certification and come pre-calibrated for quick field deployment.
            </span>
          </div>
        </div>

        {/* Right Side: High-end 3D scene & parameter sandboxing representing target node */}
        <div className="lg:col-span-6 flex flex-col justify-between glass-panel border border-slate-800 rounded-[2.5rem] bg-slate-900/20 p-6 relative overflow-hidden min-h-[580px] shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
          
          <div className="absolute top-0 right-0 p-4 font-mono text-xs text-slate-650 uppercase font-bold">
            Diagnostics Stream
          </div>

          <div className="flex-1 min-h-[360px] max-h-[460px] relative">
            <ThreeScene model={selectedItemName} />
          </div>

          <div className="border-t border-slate-800 pt-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-lg text-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.1)]">
                <Box className="w-5 h-5" />
              </span>
              <div>
                <span className="text-xl font-display font-black text-white uppercase block leading-none">{selectedItemName}</span>
                <span className="text-xs font-mono text-amber-500 uppercase tracking-widest mt-1.5 block font-bold">Active Sensor Status: Online & Calibrated</span>
              </div>
            </div>

            <TelemetrySandbox selectedProduct={selectedItemName} />
          </div>

        </div>

      </div>

      {/* Back button */}
      <div className="pt-6 border-t border-slate-800 flex justify-start flex-row">
        <button
          onClick={() => onNavigate('home')}
          className="text-xs sm:text-sm font-mono text-slate-400 hover:text-amber-500 uppercase tracking-widest flex items-center gap-2 cursor-pointer focus:outline-none transition-colors"
        >
          <ArrowRight className="w-5 h-5 rotate-180" />
          <span>Back to Main Dashboard</span>
        </button>
      </div>

    </div>
  );
}
