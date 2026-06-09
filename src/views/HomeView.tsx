import { motion } from 'motion/react';
import { useState } from 'react';
import { SystemTerminal } from '../components/SystemTerminal';
import { DeploymentNetworkMap } from '../components/DeploymentNetworkMap';
import { SentraHero } from '../components/SentraHero';
import { CinematicRotatingText } from '../components/CinematicRotatingText';
import { CinematicScrollFloat } from '../components/CinematicScrollFloat';
import { CinematicSolutionsGrid } from '../components/CinematicSolutionsGrid';
import { DigitalTwinSimulation } from '../components/DigitalTwinSimulation';
import { TelemetryMetrics } from '../components/TelemetryMetrics';
import { HardwareArrays } from '../components/HardwareArrays';
import { WorkflowSteps } from '../components/WorkflowSteps';
import { PageRoute } from '../types';
import { useTranslation } from '../LanguageContext';
import { CinematicInfiniteSocialFeed } from '../components/CinematicInfiniteSocialFeed';
import InfiniteMenu from '../components/InfiniteMenu';

const HOME_DATA = {
  tagline: "Smart. Secure. Scalable.",
  subtext: "Connecting the world, one smart solution at a time. Watch how we transform ideas into reality that leave a lasting impact.",
  corePillars: {
    title: "Smart Infrastructure Engineering",
    text: "At Sentra, we design intelligent structural monitoring systems that help bridge project managers, cities, and engineering firms protect public traffic and prolong asset lifespans."
  },
  lifecycle: [
    {
      step: "01",
      title: "Initial Analysis & Feasibility Check",
      description: "We inspect and review the physical structure, analyzing layout, stress loads, weathering, and movement limits to calibrate our monitoring system properly."
    },
    {
      step: "02",
      title: "Durable Sensor Installation",
      description: "We place high-precision vibration sensors, inclinometers, and load gauges directly on key supportive spans, joints, and pillars."
    },
    {
      step: "03",
      title: "Secure Real-Time Wire Transmissions",
      description: "Our sensors transmit accurate safety measurements continuously back to the gateway using encrypted wireless networks."
    },
    {
      step: "04",
      title: "Simplified Safety Insights Dashboard",
      description: "Our central dashboard converts raw data into simple warning charts to predict maintenance issues and avoid damage."
    }
  ],
  metrics: [
    { label: "Active Project Deployments across India", value: "350+" },
    { label: "Telemetry Carrier Uptime SLA Guaranteed", value: "99.98%" },
    { label: "High-Vibration Girders Real-time Tracking", value: "12,000 hrs" }
  ]
};

interface HomeViewProps {
  onNavigate: (page: PageRoute) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-24">
      {/* Cinematic Scroll-driven Hero */}
      <SentraHero onNavigate={onNavigate} />

      {/* Cinematic Rotating Text focal statement indicator */}
      <CinematicRotatingText />

      {/* Cinematic scroll-linked mission focal statement */}
      <CinematicScrollFloat />

      {/* Immersive Digital Twin Interaction Space for Core Solutions */}
      <DigitalTwinSimulation />

      {/* Cinematic Staggered Solutions Grid with spring-physics */}
      <CinematicSolutionsGrid onNavigate={onNavigate} />

      {/* Premium Hardware Sensor Systems visualizer */}
      <HardwareArrays />

      {/* Rebuilt Cinematic Workflow Steps Stage */}
      <WorkflowSteps />

      {/* Immersive HUD Telemetry Metrics Dashboard Section */}
      <section className="relative py-12 px-2 sm:px-6 max-w-7xl mx-auto z-10" id="global-telemetry-metrics-section-container">
        <TelemetryMetrics />
      </section>

      {/* Cinematic continuous scrolling B2B update marquee ticker */}
      <section className="relative py-6 bg-transparent" id="cinematic-social-feed-section-container">
        <CinematicInfiniteSocialFeed />
      </section>

      {/* Interactive Mainframe Hub (3D WebGL Infinite Menu Explorer) */}
      <section className="relative py-12 px-6 bg-transparent border-t border-white/5" id="interactive-mainframe-3d-menu">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]" />
              <span className="text-amber-500 font-mono text-xs tracking-[0.2em] uppercase font-bold">{t("Interactive 3D Mainframe")}</span>
            </div>
            <h3 className="text-3xl md:text-5vw font-black font-display text-white uppercase tracking-tight">
              {t("Explore Sentra Hub")}
            </h3>
            <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
              {t("Grab, drag, and spin the WebGL cluster sphere below to browse our active telemetry arrays, physical sensors, and system layers in real-time.")}
            </p>
          </div>
          
          <div className="relative h-[550px] w-full rounded-3xl overflow-hidden border border-white/10 bg-slate-950/30 backdrop-blur-md shadow-2xl">
            <InfiniteMenu 
              items={[
                {
                  image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=700&q=80',
                  link: '#global-telemetry-metrics-section-container',
                  title: 'Telemetry Core',
                  description: 'Active vibration sensors and digital alert dashboards.'
                },
                {
                  image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=80',
                  link: '#interactive-bridge-showcase',
                  title: 'Sensor Grid',
                  description: 'Triaxial tiltmeters and precise inclination monitoring.'
                },
                {
                  image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=80',
                  link: '#digital-twin-sim',
                  title: 'Digital Twins',
                  description: 'High-fidelity spatial strain tracking and FEA mappings.'
                },
                {
                  image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80',
                  link: '#global-coverage-map',
                  title: 'Smart Infrastructure',
                  description: 'Safety-centric engineering analytics deployed nationwide.'
                }
              ]} 
              scale={0.88} 
            />
          </div>
        </div>
      </section>

      {/* Deployment network map */}
      <section className="relative py-24 px-6 bg-transparent border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-16 text-center space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]" />
              <span className="text-amber-500 font-mono text-xs tracking-[0.2em] uppercase font-bold">{t("Interactive Coverage Map")}</span>
            </div>
            <h3 className="text-3xl md:text-5vw font-black font-display text-white uppercase tracking-tight">
              {t("Our National Project Footprint")}
            </h3>
            <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
              {t("Explore the nationwide network of bridges, highways, and flyovers monitored by Sentra safety systems across India.")}
            </p>
          </div>

          <DeploymentNetworkMap />

        </div>
      </section>
    </div>
  );
}
