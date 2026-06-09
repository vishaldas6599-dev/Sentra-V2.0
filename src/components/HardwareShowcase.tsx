import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Layers, 
  Database, 
  Activity, 
  Network, 
  Quote as QuoteIcon, 
  Eye, 
  Sliders, 
  X,
  FileCheck,
  CheckCircle2,
  Mail,
  Smartphone,
  Sparkles
} from 'lucide-react';
import TiltedCardFromBits from './TiltedCardFromBits';
import './HardwareShowcase.css';

interface HardwareItem {
  name: string;
  type: string;
  description: string;
  imageSrc: string;
  id: string;
  specCode: string;
  specifications: {
    resolution?: string;
    range?: string;
    battery?: string;
    protocols?: string;
    samplingRate?: string;
    protection?: string;
  };
}

interface CategoryGroup {
  category: 'edge-wireless' | 'core-comms' | 'wired';
  categoryName: string;
  subtitle: string;
  copy: string;
  items: HardwareItem[];
}

const HARDWARE_CATALOG: CategoryGroup[] = [
  {
    category: 'edge-wireless',
    categoryName: 'Edge Devices & Wireless Sensors',
    subtitle: 'Intelligent Edge Solutions',
    copy: 'Transform remote operations with our advanced gateways and data loggers that deliver real-time intelligence in the harshest conditions, from extreme temperatures to remote locations.',
    items: [
      {
        name: 'Tiltmeter Event Detection',
        type: 'Wireless Sensors',
        description: 'Smart tilt sensing with event-based alerts to capture sudden movements or critical structural shifts instantly.',
        imageSrc: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&h=300&w=300&q=80',
        id: 'tiltmeter-event',
        specCode: 'SENS-TILT-EVT-V3',
        specifications: {
          resolution: '0.001° Dual Axis',
          range: '±15° Angle Matrix',
          battery: '8 Years Lithium Pack',
          protocols: 'Sub-GHz Secure Mesh',
          samplingRate: 'Triggered up to 500 Hz',
          protection: 'IP68 Hermetic Alloy'
        }
      },
      {
        name: 'Laser Tiltmeter',
        type: 'Wireless Sensors',
        description: 'High-precision tilt measurement combined with laser distance monitoring for unparalleled structural analysis.',
        imageSrc: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&h=300&w=300&q=80',
        id: 'laser-tiltmeter',
        specCode: 'SENS-LAS-TILT-X',
        specifications: {
          resolution: '0.0005° Tilt // 0.1mm Distance',
          range: 'Up to 50 Meters distance tracking',
          battery: '10 Years Use Cells',
          protocols: 'Thread IPv6 Mesh Network',
          samplingRate: '5 Hz Constant Loop',
          protection: 'IP68 Dual Gasket Seal'
        }
      },
      {
        name: 'Vibration Meter',
        type: 'Wireless Sensors',
        description: 'Advanced three-axis vibration sensing with internal calculation of PPV and dominant frequency.',
        imageSrc: 'https://images.unsplash.com/photo-1601524909162-be87252be298?auto=format&fit=crop&h=300&w=300&q=80',
        id: 'vibration-meter',
        specCode: 'SEISMIC-VIB-MOD-I',
        specifications: {
          resolution: '16-Bit Peak Vibration Digitizer',
          range: 'PPV Core Compliant // DIN 4150-3',
          battery: '6 Years High Capacity',
          protocols: 'LTE-M / NB-IoT Cellular Secure',
          samplingRate: 'Continuous Burst 2000 Hz',
          protection: 'Cast Iron Waterproof Structure'
        }
      },
      {
        name: 'GNSS Meter',
        type: 'Wireless Sensors',
        description: 'Satellite-based displacement monitoring providing precise three-axis geospatial positioning data.',
        imageSrc: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&h=300&w=300&q=80',
        id: 'gnss-meter',
        specCode: 'GEO-GPS-RTK-MILL',
        specifications: {
          resolution: '2mm 3D Resolution accuracy',
          range: 'Global Precision Multi-satellite',
          battery: 'Integrated All-Weather Solar Guard',
          protocols: 'GSM Multi-carrier Backup',
          samplingRate: '1 Hz RTK Differential Coordinates',
          protection: 'NEMA 4X Outdoor Hardened Shield'
        }
      },
      {
        name: 'Analog Data Logger',
        type: 'Data Loggers',
        description: 'Versatile logger for analog sensors, supporting bridge-based and voltage-output devices.',
        imageSrc: 'https://images.unsplash.com/photo-1597484211616-3615260192b3?auto=format&fit=crop&h=300&w=300&q=80',
        id: 'analog-logger',
        specCode: 'LOG-ANALOG-Mux16',
        specifications: {
          resolution: '16x Channels Differential 0-10V',
          range: 'Universal Wheatstone bridge & currents',
          battery: 'Line 24V with internal SLA backup UPS',
          protocols: 'LTE Cellular Encoded Stream',
          samplingRate: '100 Hz Continuous Multi-channel',
          protection: 'IP67 Polycarbonate Wall Case'
        }
      },
      {
        name: 'Digital Data Logger',
        type: 'Data Loggers',
        description: 'Scalable digital logging solution for RS485 and SDI-12 sensor networks.',
        imageSrc: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&h=300&w=300&q=80',
        id: 'digital-logger',
        specCode: 'LOG-DIG-BUS-A25',
        specifications: {
          resolution: 'High Speed RS-485 Modbus protocol',
          range: 'Links up to 64 daisy-chained sensors',
          battery: '5 Years Autonomous Internal',
          protocols: 'LTE / Sub-Ghz Dual Antenna',
          samplingRate: '250 Hz Continuous Dynamic logger',
          protection: 'Explosion-proof ATEX Certified Shell'
        }
      },
      {
        name: 'PicoNode Data Logger',
        type: 'Data Loggers',
        description: 'Compact, ultra-low-power logger designed for single-sensor deployments.',
        imageSrc: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&h=300&w=300&q=80',
        id: 'piconode-logger',
        specCode: 'LOG-PICO-WIRELESS-E',
        specifications: {
          resolution: 'Single-sensor dedicated 24-bit digitizer',
          range: 'Precision strain or displacement link',
          battery: '5 Years Double-AA battery size',
          protocols: 'Thread Mesh Sub-GHz telemetry',
          samplingRate: '20 Hz Dormant Duty Intervals',
          protection: 'Ultra-compact IP68 Waterproof Capsule'
        }
      },
      {
        name: 'Vibrating Wire Logger',
        type: 'Data Loggers',
        description: 'Robust logging for vibrating wire sensors, ensuring accurate frequency readings in geotechnical applications.',
        imageSrc: 'https://images.unsplash.com/photo-1517055720413-6ca18ab17c3e?auto=format&fit=crop&h=300&w=300&q=80',
        id: 'vw-logger',
        specCode: 'LOG-VW-GEO-STAB',
        specifications: {
          resolution: '0.01 Hz Resonant phase detection',
          range: '400 Hz - 6000 Hz sweeping excitation',
          battery: '10 Years Low Power Geotechnical',
          protocols: 'Multi-Uplink Wireless Hub',
          samplingRate: 'Scheduled Hourly readings',
          protection: 'NEMA 6 Waterproof Marine Grade'
        }
      },
      {
        name: 'Vibrating Wire RCR',
        type: 'Data Loggers',
        description: 'Specialized data logger for vibrating wire RCR sensors with enhanced signal processing.',
        imageSrc: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&h=300&w=300&q=80',
        id: 'vw-rcr',
        specCode: 'LOG-VW-RCR-PHASE',
        specifications: {
          resolution: 'Coaxial Resonant Signal Processing',
          range: 'Self-adjusting dynamic excitation sweep',
          battery: 'High Density Cells with Solar Link option',
          protocols: 'Encrypted RS-485 Modbus telemetry',
          samplingRate: '50 Hz Extreme Fast Sweeps',
          protection: 'IP68 Cast Iron Enclosure'
        }
      },
      {
        name: 'Tilt90 Tiltmeter',
        type: 'Wireless Sensors',
        description: 'Three-axis tilt sensor offering rugged stability, low noise, and long-range wireless telemetry for continuous monitoring.',
        imageSrc: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&h=300&w=300&q=80',
        id: 'tilt90',
        specCode: 'SENS-TILT-90-TRIAX',
        specifications: {
          resolution: '0.001° Three-Axis tilt angle',
          range: 'Full 360-degree gravity vector sync',
          battery: '12 Years Ultra-Stable Battery',
          protocols: 'High Range sub-1GHz Mesh',
          samplingRate: '10 Hz Constant monitoring',
          protection: 'Tungsten Hardened Marine Housing'
        }
      }
    ]
  },
  {
    category: 'core-comms',
    categoryName: 'Core Communications',
    subtitle: 'Connecting the Future',
    copy: 'Discover our range of Core communication solutions, designed to keep you connected securely in standard or remote scenarios.',
    items: [
      {
        name: 'Gateway',
        type: 'Narrowband Communications',
        description: 'Reliable 4G LTE gateway that securely forwards data from remote sensors, ensuring real-time monitoring even in harsh outdoor environments.',
        imageSrc: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&h=300&w=300&q=80',
        id: 'gateway',
        specCode: 'COMMS-GW-4G-LTE',
        specifications: {
          resolution: 'Zero Loss Signal Relaying Router',
          range: 'Connects up to 500 Field Nodes',
          battery: 'Mains Powered with Persistent backup UPS',
          protocols: '5G / 4G Cellular and Fiber ethernet',
          samplingRate: 'Zero Latency Packet Forwarding',
          protection: 'NEMA 4X Industrial Locking Box'
        }
      },
      {
        name: 'Repeater',
        type: 'Narrowband Communications',
        description: 'Boosts wireless signal range to keep sensors connected across long distances and challenging terrains, ensuring uninterrupted data flow.',
        imageSrc: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&h=300&w=300&q=80',
        id: 'repeater',
        specCode: 'COMMS-REP-RANGE-XT',
        specifications: {
          resolution: 'Linear RF Signal Multiplier',
          range: 'Expands operational field range up to 12 km',
          battery: 'Solar Integrated 10W Solid State Panel',
          protocols: 'High Gain Sub-1GHz Antennas',
          samplingRate: 'Active Relay Packet Streams',
          protection: 'IP67 Weatherproof Mast Clamping'
        }
      },
      {
        name: 'Thread',
        type: 'Broadband Communications',
        description: 'High-performance broadband node that delivers fast, reliable 4G/LTE data communication for multi-sensor networks, even in remote or harsh environments.',
        imageSrc: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&h=300&w=300&q=80',
        id: 'thread',
        specCode: 'COMMS-THRDBAND-V5',
        specifications: {
          resolution: 'High Throughput IPv6 Mesh Router Node',
          range: 'Self-healing mesh dynamic route topology',
          battery: 'Bus-powered direct from gateway hub',
          protocols: 'IEEE 802.15.4 Secure Encrypted Stream',
          samplingRate: 'Acyclic Real-time Payload Packing',
          protection: 'ATEX Zone 1 Explosion Rated Gasket'
        }
      }
    ]
  },
  {
    category: 'wired',
    categoryName: 'Wired Dynamic Sensors',
    subtitle: 'Precision Sensing Technology',
    copy: 'Experience unparalleled accuracy with our vibrating wire sensors and strain gauges, engineered for precise structural health monitoring that protects critical infrastructure and assets.',
    items: [
      {
        name: 'Strain Gauge',
        type: 'Wired Sensors',
        description: 'Compact wired strain gauge for accurate strain and load measurement.',
        imageSrc: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&h=300&w=300&q=80',
        id: 'strain-gauge',
        specCode: 'SENS-STRN-GAUGE-AL',
        specifications: {
          resolution: '1 Micro-Strain precision sensing',
          range: 'Tension & Compression equilibrium',
          battery: 'Excitations from main Logging Device',
          protocols: 'Wheatstone Bridge analog line output',
          samplingRate: '1000 Hz Transient Stress Capture',
          protection: 'Epoxy embedded hermetic matrix layer'
        }
      },
      {
        name: 'Accelerometer',
        type: 'Wired Sensors',
        description: 'High-fidelity acceleration monitoring for rotating machinery and bridges.',
        imageSrc: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&h=300&w=300&q=80',
        id: 'accelerometer',
        specCode: 'SENS-ACCEL-HIGH-FID',
        specifications: {
          resolution: 'Sub-micro gravitational acceleration units',
          range: 'High resonant frequency range flat amplitude',
          battery: 'Powered by connected logger current',
          protocols: 'Coaxial High-Shield Solid line feed',
          samplingRate: '5000 Hz Massive Dynamic Frequency',
          protection: 'Full Titanium Gland Welded backplate'
        }
      }
    ]
  }
];

export function HardwareShowcase() {
  const [activeCategory, setActiveCategory] = useState<'edge-wireless' | 'core-comms' | 'wired'>('edge-wireless');
  const [selectedProduct, setSelectedProduct] = useState<HardwareItem | null>(null);
  const [quoteProduct, setQuoteProduct] = useState<HardwareItem | null>(null);
  const [quoteSuccess, setQuoteSuccess] = useState(false);
  const [quoteEmail, setQuoteEmail] = useState('');
  
  // Carousel dragging references
  const carouselTrackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Track viewport width for perfect carousel aspect ratios
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 640;

  const activeCategoryData = HARDWARE_CATALOG.find(cat => cat.category === activeCategory) || HARDWARE_CATALOG[0];

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!carouselTrackRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - carouselTrackRef.current.offsetLeft);
    setScrollLeft(carouselTrackRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !carouselTrackRef.current) return;
    e.preventDefault();
    const x = e.pageX - carouselTrackRef.current.offsetLeft;
    const walk = (x - startX) * 2; // multiply scroll speed
    carouselTrackRef.current.scrollLeft = scrollLeft - walk;
  };

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (!carouselTrackRef.current) return;
    const scrollAmount = 340;
    carouselTrackRef.current.scrollTo({
      left: carouselTrackRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount),
      behavior: 'smooth'
    });
  };

  // Prevent scroll propagation issues and clear modals on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null);
        setQuoteProduct(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quoteEmail.trim() === '') return;
    setQuoteSuccess(true);
    setTimeout(() => {
      setQuoteSuccess(false);
      setQuoteProduct(null);
      setQuoteEmail('');
    }, 2500);
  };

  return (
    <div className="w-full space-y-12 select-none" id="sentra-hardware-showcase-container">
      {/* Immersive HUD Header Block */}
      <div className="space-y-4 max-w-4xl">
        <div className="inline-flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_10px_#f59e0b] animate-pulse" />
          <span className="text-amber-500 font-mono text-xs tracking-[0.25em] uppercase font-bold text-glow-amber">
            Active Hardware Registry
          </span>
        </div>
        
        <h2 className="text-3xl sm:text-5.5xl font-black font-display text-white uppercase tracking-tight text-glow-headline leading-none">
          Our Product Line
        </h2>
        
        <p className="text-sm md:text-base text-slate-300 font-sans font-light leading-relaxed max-w-3xl border-l border-amber-500/20 pl-4 py-1">
          Explore our range of professional structural sensing nodes, wireless data telemetries, and long range core data networks engineered to perform flawlessly under physical load constraints.
        </p>
      </div>

      {/* Category Navigation Menu Bar */}
      <div className="w-full flex justify-start border-b border-slate-800 pb-2 overflow-x-auto no-scrollbar relative z-10 gap-4 mt-8">
        {HARDWARE_CATALOG.map((cat) => (
          <button
            key={cat.category}
            onClick={() => {
              setActiveCategory(cat.category);
              // Reset scroll to 0 when category changes
              if (carouselTrackRef.current) {
                carouselTrackRef.current.scrollLeft = 0;
              }
            }}
            className={`relative pb-4 text-xs font-mono uppercase tracking-widest transition-colors flex items-center gap-2.5 cursor-pointer whitespace-nowrap focus:outline-none ${
              activeCategory === cat.category
                ? 'text-amber-500 font-extrabold font-black'
                : 'text-slate-500 hover:text-slate-350'
            }`}
          >
            <span>{cat.categoryName}</span>
            {activeCategory === cat.category && (
              <motion.div
                layoutId="activeCategoryBorder"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-500"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Intro and Draggable Swiper Container Panel */}
      <div className="space-y-6 relative overflow-hidden">
        {/* Dynamic description of active category */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-slate-400">
          <div className="space-y-0.5 max-w-2xl">
            <span className="text-[10px] font-mono text-amber-500 font-bold uppercase tracking-[0.15em]">
              {activeCategoryData.subtitle}
            </span>
            <p className="text-xs sm:text-sm font-sans font-light leading-relaxed">
              {activeCategoryData.copy}
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2 shrink-0 select-none">
            <button 
              onClick={() => scrollCarousel('left')}
              className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-amber-500 transition-colors cursor-pointer focus:outline-none"
              aria-label="Previous Products"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              onClick={() => scrollCarousel('right')}
              className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-amber-500 transition-colors cursor-pointer focus:outline-none"
              aria-label="Next Products"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* DRAGGABLE CAROUSEL OUTER TRACK WRAPPER */}
        {/* Maintain strict margin and padding to prevent 3D tilt clipping/overflow */}
        <div 
          className="relative w-full overflow-hidden" 
          id="draggable-hardware-carousel-outer"
        >
          {/* Subtle horizontal gradient overlays to indicate swiping depth */}
          <div className="absolute top-0 bottom-0 left-0 w-12 bg-gradient-to-r from-slate-950 to-transparent pointer-events-none z-20 opacity-40 md:opacity-80" />
          <div className="absolute top-0 bottom-0 right-0 w-12 bg-gradient-to-l from-slate-950 to-transparent pointer-events-none z-20 opacity-40 md:opacity-80" />

          {/* Draggable container with snapping and touch/mouse sliding */}
          <div
            ref={carouselTrackRef}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            className={`flex gap-6 overflow-x-auto select-none py-6 px-1.5 md:px-8 no-scrollbar scroll-smooth snap-x ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            style={{ scrollbarWidth: 'none' }}
          >
            {activeCategoryData.items.map((item) => (
              <div 
                key={item.id} 
                className="flex-shrink-0 w-[260px] sm:w-[290px] snap-center select-none"
              >
                <TiltedCardFromBits
                  imageSrc={item.imageSrc}
                  altText={item.name}
                  captionText={item.name}
                  containerHeight={isMobile ? '350px' : '395px'}
                  containerWidth="100%"
                  imageHeight={isMobile ? '240px' : '285px'}
                  imageWidth="100%"
                  scaleOnHover={1.03}
                  rotateAmplitude={12}
                  showTooltip={false}
                  displayOverlayContent={true}
                  overlayContent={
                    <div className="w-full h-full p-4 flex flex-col justify-between text-left rounded-[15px] relative overflow-hidden z-20">
                      {/* Top status indicator matrix */}
                      <div className="flex justify-between items-start">
                        <span className="p-1 px-2.5 rounded bg-black/75 border border-white/5 text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-wider backdrop-blur-md">
                          IP68 SECURE
                        </span>
                        <div className="flex gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                        </div>
                      </div>

                      {/* Bot details content */}
                      <div className="space-y-2 mt-auto bg-gradient-to-t from-slate-950/85 via-slate-950/65 to-transparent p-3 rounded-b-[15px] border-t border-white/5 backdrop-blur-xs">
                        <span className="text-[9px] font-mono text-amber-500 font-bold tracking-widest uppercase block">
                          {item.type}
                        </span>
                        
                        {/* Glowing product name text effect */}
                        <h4 className="text-sm font-display font-black uppercase text-white tracking-tight text-glow-amber-title line-clamp-1 leading-tight">
                          {item.name}
                        </h4>
                        
                        <p className="text-[10px] text-slate-350 font-sans font-light leading-snug line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  }
                />

                {/* Sub-card interactive commands: View & Quote Buttons */}
                <div className="mt-3 flex gap-2 border border-slate-800 bg-[#070b13]/80 p-2.5 rounded-xl justify-between items-center z-10 relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProduct(item);
                    }}
                    className="flex-1 py-2 px-3 text-[10px] font-mono uppercase tracking-widest border border-slate-800 hover:border-amber-500/20 bg-slate-900 hover:bg-amber-500/10 text-slate-400 hover:text-amber-500 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer focus:outline-none"
                  >
                    <Eye className="w-3 h-3" />
                    <span>View Spec</span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setQuoteProduct(item);
                    }}
                    className="flex-1 py-2 px-3 text-[10px] font-mono uppercase tracking-widest bg-amber-600 hover:bg-amber-550 text-white rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer font-bold focus:outline-none shadow-md shadow-amber-600/15"
                  >
                    <QuoteIcon className="w-3 h-3" />
                    <span>Get Quote</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SPECIFICATIONS DRAWER / DETAILS MODAL OVERLAY */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="relative w-full max-w-lg bg-[#0a0f1d] border border-slate-800 shadow-2xl rounded-3xl p-6 overflow-hidden md:p-8 text-left z-10"
            >
              {/* Background blueprint decorative graph lines */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.03] select-none" />
              
              <div className="flex justify-between items-start pb-4 border-b border-slate-800">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded font-black inline-block uppercase tracking-wider">
                    {selectedProduct.specCode}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-display font-black text-white uppercase tracking-tight pt-1">
                    {selectedProduct.name}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="p-1 px-1.5 ring-1 ring-slate-800 hover:ring-slate-700 bg-slate-900 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer focus:outline-none"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* SPECIFICATION MATRIX GRID */}
              <div className="py-6 space-y-4 font-mono text-xs text-slate-300">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-slate-900/40 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-[9px] text-slate-500 uppercase font-black">Accuracy // Resolution</span>
                    <span className="block text-white font-extrabold">{selectedProduct.specifications.resolution || 'Standard Analog'}</span>
                  </div>
                  <div className="p-3 bg-slate-900/40 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-[9px] text-slate-500 uppercase font-black">Working Range</span>
                    <span className="block text-white font-extrabold">{selectedProduct.specifications.range || 'Calibrated Continuous'}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-slate-900/40 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-[9px] text-slate-500 uppercase font-black">Communications Telemetry</span>
                    <span className="block text-white font-extrabold">{selectedProduct.specifications.protocols || 'Sub-Ghz Direct'}</span>
                  </div>
                  <div className="p-3 bg-slate-900/40 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-[9px] text-slate-500 uppercase font-black">Digitizing Speed</span>
                    <span className="block text-white font-extrabold">{selectedProduct.specifications.samplingRate || 'Scheduled'}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-slate-900/40 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-[9px] text-slate-500 uppercase font-black">Site Power Source</span>
                    <span className="block text-white font-extrabold">{selectedProduct.specifications.battery || 'Cable Power'}</span>
                  </div>
                  <div className="p-3 bg-slate-900/40 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-[9px] text-slate-500 uppercase font-black">Environmental Class</span>
                    <span className="block text-white font-extrabold">{selectedProduct.specifications.protection || 'IP68 Weatherproof'}</span>
                  </div>
                </div>
              </div>

              {/* Explanatory notes */}
              <div className="bg-slate-900/80 p-4 border border-slate-850 rounded-2xl flex gap-3 text-slate-400 font-sans text-xs font-light tracking-wide leading-relaxed">
                <Sliders className="w-5 h-5 text-amber-500 shrink-0" />
                <div>
                  <span className="font-bold text-white block">Calibration & Gland Safeguards</span>
                  Each unit is fully waterproof, pressure certified, and pre-calibrated against National Physical Laboratory (NPL) standards. Ships with site mounting anchors and local logging scripts.
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="py-2.5 px-5 text-xs font-mono uppercase tracking-widest text-slate-450 hover:text-white transition-colors cursor-pointer focus:outline-none"
                >
                  Close Specification
                </button>
                <button
                  onClick={() => {
                    setQuoteProduct(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="py-2.5 px-6 text-xs font-mono uppercase tracking-wider bg-amber-600 hover:bg-amber-550 text-white rounded-xl font-bold transition-all cursor-pointer focus:outline-none"
                >
                  Request Quote Block
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* REQUEST QUOTE DIALOG OVERLAY */}
      <AnimatePresence>
        {quoteProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuoteProduct(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="relative w-full max-w-md bg-[#0a0f1d] border border-slate-800 shadow-2xl rounded-3xl p-6 overflow-hidden md:p-8 text-left z-10"
            >
              <div className="flex justify-between items-start pb-4 border-b border-slate-800">
                <div className="space-y-1">
                  <span className="text-[10px] text-amber-500 font-mono tracking-widest font-black uppercase">RFQ / Sales Request Gateway</span>
                  <h3 className="text-xl font-display font-black text-white uppercase tracking-tight">
                    Quote Interest Block
                  </h3>
                </div>
                <button
                  onClick={() => setQuoteProduct(null)}
                  className="p-1 px-1.5 ring-1 ring-slate-800 hover:ring-slate-700 bg-slate-900 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer focus:outline-none"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {quoteSuccess ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                    <CheckCircle2 className="w-8 h-8 animate-bounce" />
                  </div>
                  <h4 className="text-lg font-display font-bold text-white uppercase">Uplink Secured!</h4>
                  <p className="text-xs text-slate-400 font-sans tracking-wide leading-relaxed max-w-sm">
                    Your quote request for <strong>{quoteProduct.name}</strong> has been transmitted successfully. Our technical sales field advisors will reply shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleQuoteSubmit} className="py-6 space-y-4">
                  <div className="p-4 bg-slate-900 border border-slate-850 rounded-2xl flex gap-3.5 items-center">
                    <FileCheck className="w-5 h-5 text-amber-500 shrink-0" />
                    <div>
                      <span className="text-xs text-white uppercase font-mono tracking-widest font-bold">Inquired Device</span>
                      <span className="block text-sm text-slate-300 font-sans font-light mt-0.5">{quoteProduct.name}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="quote-email-input" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-black">
                      Contact Email Coordinates
                    </label>
                    <input
                      id="quote-email-input"
                      type="email"
                      required
                      value={quoteEmail}
                      onChange={(e) => setQuoteEmail(e.target.value)}
                      placeholder="e.g. city-engineer@gov.in"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-xs font-mono uppercase select-all focus:outline-none shadow-inner"
                    />
                  </div>

                  <p className="text-[9px] text-slate-500 leading-snug font-sans font-light tracking-wide italic">
                    By submitting your interest, you trigger an autonomous connection to Clove Technologies technical sales desk.
                  </p>

                  <div className="pt-4 border-t border-slate-800 flex justify-end gap-3 mt-6">
                    <button
                      type="button"
                      onClick={() => setQuoteProduct(null)}
                      className="py-2.5 px-4 text-xs font-mono uppercase text-slate-400 hover:text-white transition-colors cursor-pointer focus:outline-none"
                    >
                      Cancel Setup
                    </button>
                    <button
                      type="submit"
                      className="py-2.5 px-6 text-xs font-mono uppercase bg-amber-600 hover:bg-amber-550 text-white rounded-xl font-bold transition-all cursor-pointer focus:outline-none shadow-md shadow-amber-600/10 flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Transmit RFQ</span>
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
