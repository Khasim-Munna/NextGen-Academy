import React, { useState } from 'react';
import { Cpu, Radio, Terminal, Award, Zap, Code2 } from 'lucide-react';

export function FuturisticHeroVisual() {
  const [activeNode, setActiveNode] = useState(null);

  const nodes = [
    { id: 'cse', label: 'CSE Core', icon: Cpu, x: 50, y: 15, color: '#00F0FF', desc: 'OS, DBMS & Distributed Systems' },
    { id: 'dsa', label: 'Algorithms', icon: Code2, x: 82, y: 38, color: '#2563EB', desc: 'Trees, Graphs & DP Patterns' },
    { id: 'ece', label: 'ECE & VLSI', icon: Radio, x: 74, y: 78, color: '#38BDF8', desc: 'Verilog, FPGA & Signals' },
    { id: 'gate', label: 'GATE Prep', icon: Award, x: 26, y: 78, color: '#F59E0B', desc: 'PYQs & Rank Estimator' },
    { id: 'ai', label: 'AI & Python', icon: Zap, x: 18, y: 38, color: '#8B5CF6', desc: 'NumPy, Neural Nets & Microservices' }
  ];

  return (
    <div className="hero-visual-container" style={{ position: 'relative', width: '100%', height: '100%', minHeight: 440 }}>
      {/* Background Radial Glow */}
      <div className="glow-ambient-cyan" style={{ top: '15%', left: '15%', width: '70%', height: '70%', opacity: 0.6 }} />

      {/* SVG Connecting Circuit Paths */}
      <svg
        viewBox="0 0 100 100"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}
      >
        <circle cx="50" cy="50" r="32" fill="none" stroke="rgba(6, 182, 212, 0.2)" strokeWidth="0.75" strokeDasharray="2 2" />
        <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(37, 99, 235, 0.15)" strokeWidth="0.5" />

        {/* Center to Peripheral Connections */}
        <line x1="50" y1="50" x2="50" y2="15" stroke="rgba(0, 240, 255, 0.35)" strokeWidth="1" />
        <line x1="50" y1="50" x2="82" y2="38" stroke="rgba(37, 99, 235, 0.35)" strokeWidth="1" />
        <line x1="50" y1="50" x2="74" y2="78" stroke="rgba(56, 189, 248, 0.35)" strokeWidth="1" />
        <line x1="50" y1="50" x2="26" y2="78" stroke="rgba(245, 158, 11, 0.35)" strokeWidth="1" />
        <line x1="50" y1="50" x2="18" y2="38" stroke="rgba(139, 92, 246, 0.35)" strokeWidth="1" />

        {/* Outer Ring Polygon */}
        <polygon
          points="50,15 82,38 74,78 26,78 18,38"
          fill="rgba(11, 19, 43, 0.35)"
          stroke="rgba(6, 182, 212, 0.25)"
          strokeWidth="0.8"
        />
      </svg>

      {/* Center Core Node */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 96,
          height: 96,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #0B132B 0%, #070B19 100%)',
          border: '2px solid #00F0FF',
          boxShadow: '0 0 35px rgba(0, 240, 255, 0.5), inset 0 0 15px rgba(0, 240, 255, 0.3)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 5,
          cursor: 'pointer'
        }}
        className="animate-pulse-glow"
      >
        <Terminal size={26} color="#00F0FF" />
        <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#F8FAFC', letterSpacing: '0.05em', marginTop: 3 }}>
          NEXTGEN
        </span>
      </div>

      {/* Interactive Orbiting Nodes */}
      {nodes.map((node) => {
        const IconComponent = node.icon;
        const isHovered = activeNode === node.id;

        return (
          <div
            key={node.id}
            onMouseEnter={() => setActiveNode(node.id)}
            onMouseLeave={() => setActiveNode(null)}
            style={{
              position: 'absolute',
              top: `${node.y}%`,
              left: `${node.x}%`,
              transform: `translate(-50%, -50%) scale(${isHovered ? 1.15 : 1})`,
              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
              zIndex: isHovered ? 15 : 4,
              cursor: 'pointer'
            }}
          >
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: '50%',
                background: '#0B132B',
                border: `2px solid ${node.color}`,
                boxShadow: isHovered ? `0 0 25px ${node.color}` : `0 0 12px rgba(0, 0, 0, 0.5)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: node.color
              }}
            >
              <IconComponent size={22} />
            </div>

            {/* Label below node */}
            <div
              style={{
                marginTop: 6,
                background: 'rgba(7, 11, 25, 0.85)',
                backdropFilter: 'blur(8px)',
                padding: '2px 8px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.1)',
                fontSize: '0.72rem',
                fontWeight: 700,
                color: '#F8FAFC',
                textAlign: 'center',
                whiteSpace: 'nowrap'
              }}
            >
              {node.label}
            </div>

            {/* Hover Tooltip Card */}
            {isHovered && (
              <div
                style={{
                  position: 'absolute',
                  top: '110%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'rgba(11, 19, 43, 0.95)',
                  border: `1px solid ${node.color}`,
                  padding: '0.6rem 0.9rem',
                  borderRadius: 8,
                  fontSize: '0.75rem',
                  color: '#E2E8F0',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                  width: 170,
                  textAlign: 'center',
                  pointerEvents: 'none'
                }}
                className="animate-fade-in"
              >
                {node.desc}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
