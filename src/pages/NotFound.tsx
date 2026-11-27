import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Terminal, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/common/Button';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-xl w-full text-center">
        {/* Futuristic Status Code */}
        <div className="relative mb-6 inline-block">
          <span className="text-8xl sm:text-9xl font-extrabold tracking-tighter font-mono bg-gradient-to-r from-primary-accent via-secondary-accent to-highlight bg-clip-text text-transparent">
            404
          </span>
          <div className="absolute -bottom-2 inset-x-0 flex justify-center">
            <span className="px-3 py-1 rounded-full bg-secondary-bg border border-red-500/40 text-red-400 text-xs font-mono">
              [ERR_COORDINATES_NOT_FOUND]
            </span>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-primary-text mb-3">
          Quantum Sector Uncharted
        </h1>
        <p className="text-secondary-text text-sm sm:text-base leading-relaxed mb-8 max-w-md mx-auto">
          The requested route or neural pathway does not exist in this dimension. The page may have shifted, or the URL might have an anomaly.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button
            href="/"
            variant="primary"
            size="md"
            icon={Home}
          >
            Return to Command Center
          </Button>
          <Button
            href="/projects"
            variant="secondary"
            size="md"
            icon={ArrowLeft}
          >
            Browse Projects
          </Button>
        </div>

        {/* Diagnostic terminal box */}
        <div className="mt-12 p-4 rounded-2xl bg-card-bg/60 border border-white/5 text-left text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2 text-primary-accent mb-2">
            <Terminal className="w-3.5 h-3.5" />
            <span>telemetry.log</span>
          </div>
          <p className="text-slate-500">&gt; routing_table.lookup(window.location.pathname) -&gt; NULL</p>
          <p className="text-slate-500">&gt; fallback_handler initialized successfully</p>
        </div>
      </div>
    </div>
  );
};
