import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Play,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { SectionHeader } from './ui/SectionHeader';

interface PipelineConfig {
  id: string;
  name: string;
  source: string;
  baseRows: number;
  baseQuality: number;
  duration: string;
}

const PIPELINES: PipelineConfig[] = [
  {
    id: 'customer-360',
    name: 'Customer 360 Sync',
    source: 'Postgres + Stripe',
    baseRows: 142800,
    baseQuality: 96.4,
    duration: '1.42s',
  },
  {
    id: 'revenue-ledger',
    name: 'Revenue Ledger',
    source: 'Snowflake + NetSuite',
    baseRows: 86420,
    baseQuality: 97.8,
    duration: '0.98s',
  },
  {
    id: 'ml-features',
    name: 'ML Feature Store',
    source: 'BigQuery + Kafka',
    baseRows: 512000,
    baseQuality: 95.9,
    duration: '2.15s',
  },
];

const STAGES = [
  'Ingest Sources',
  'Schema Validation',
  'Transform & Deduplicate',
  'Quality Gate',
];

export const Demo: React.FC = () => {
  const [selectedId, setSelectedId] = useState(PIPELINES[0].id);
  const [deduplicate, setDeduplicate] = useState(true);
  const [strictSchema, setStrictSchema] = useState(true);
  const [quarantineNulls, setQuarantineNulls] = useState(false);

  const [isRunning, setIsRunning] = useState(false);
  const [currentStage, setCurrentStage] = useState(3);

  const pipeline =
    PIPELINES.find((p) => p.id === selectedId) ?? PIPELINES[0];

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setCurrentStage((prev) => {
        if (prev >= STAGES.length - 1) {
          setIsRunning(false);
          return prev;
        }
        return prev + 1;
      });
    }, 650);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  const handleRun = () => {
    setCurrentStage(0);
    setIsRunning(true);
  };

  const handleReset = () => {
    setIsRunning(false);
    setCurrentStage(0);
  };

  // Dynamically computed metrics based on active rules
  const qualityBonus =
    (deduplicate ? 1.8 : 0) +
    (strictSchema ? 1.2 : 0) +
    (quarantineNulls ? 0.6 : 0);
  const computedQuality = Math.min(
    100,
    pipeline.baseQuality + qualityBonus
  ).toFixed(1);

  const quarantinedCount =
    (deduplicate ? 312 : 0) + (quarantineNulls ? 148 : 0);
  const cleanRows = (pipeline.baseRows - quarantinedCount).toLocaleString();
  const progressPct = Math.round(((currentStage + 1) / STAGES.length) * 100);

  return (
    <section
      id="demo"
      className="relative overflow-hidden bg-[#06010A] py-14 sm:py-16"
    >
      <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Interactive Demo"
          titlePrefix="Test the"
          titleHighlight="Pipeline Workspace."
          description="Select a pipeline, toggle governance rules, and run a live simulation to see real-time quality metrics and execution logs."
        />

        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* Left 5 Cols: Pipeline Selector + Rule Toggles + Run Controls */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-[#C084FC]/20 bg-[#11071C] p-4 sm:p-6">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-medium text-[#E9D5FF] mb-2.5 flex items-center gap-1.5">
                  <Database className="h-3.5 w-3.5 text-[#C084FC]" />
                  Select Pipeline
                </p>
                <div className="flex flex-wrap gap-2">
                  {PIPELINES.map((item) => {
                    const active = item.id === pipeline.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setIsRunning(false);
                          setSelectedId(item.id);
                          setCurrentStage(3);
                        }}
                        className={`rounded-full px-3.5 py-1.5 font-[family-name:var(--font-display)] text-xs font-normal transition-colors ${
                          active
                            ? 'bg-[#8B2CF5] text-white'
                            : 'border border-white/12 bg-[#08020E] text-[#A69BB3] hover:text-white hover:border-[#C084FC]/40'
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#E9D5FF] mb-2.5 flex items-center gap-1.5">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#C084FC]" />
                  Governance Rules
                </p>
                <div className="space-y-2">
                  {[
                    {
                      label: 'Deduplicate Records',
                      checked: deduplicate,
                      onChange: () => setDeduplicate((v) => !v),
                    },
                    {
                      label: 'Strict Schema Check',
                      checked: strictSchema,
                      onChange: () => setStrictSchema((v) => !v),
                    },
                    {
                      label: 'Auto-Quarantine Nulls',
                      checked: quarantineNulls,
                      onChange: () => setQuarantineNulls((v) => !v),
                    },
                  ].map((rule) => (
                    <button
                      key={rule.label}
                      type="button"
                      onClick={rule.onChange}
                      className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#08020E] px-3.5 py-2.5 text-left text-xs sm:text-sm text-[#D6CCE2] transition-colors hover:border-[#C084FC]/40"
                    >
                      <span>{rule.label}</span>
                      <span
                        className={`inline-flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${
                          rule.checked ? 'bg-[#8B2CF5]' : 'bg-white/15'
                        }`}
                      >
                        <span
                          className={`h-4 w-4 rounded-full bg-white transition-transform ${
                            rule.checked ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2.5 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={handleRun}
                disabled={isRunning}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#A855F7] to-[#7E22CE] px-4 py-2.5 font-[family-name:var(--font-display)] text-xs sm:text-sm font-medium text-white border border-[#D8B4FE]/35 transition-opacity disabled:opacity-60"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>{isRunning ? 'Running Pipeline...' : 'Run Pipeline'}</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset pipeline"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#08020E] text-[#A69BB3] hover:text-white hover:border-[#C084FC]/40 transition-colors"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right 7 Cols: Live Execution & Quality Output */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-[#C084FC]/20 bg-[#11071C] p-4 sm:p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-normal text-white">
                    {pipeline.name}
                  </h3>
                  <p className="text-xs text-[#A69BB3]">
                    Source: {pipeline.source}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C084FC]/35 bg-[#8B2CF5]/20 px-3 py-1 text-xs font-medium text-[#E9D5FF]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {isRunning ? 'Executing' : 'Completed'} · {progressPct}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#08020E]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#8B2CF5] to-[#E9D5FF] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {/* Stage Log List */}
              <div className="mt-5 space-y-2">
                {STAGES.map((stage, idx) => {
                  const done = idx <= currentStage;
                  return (
                    <div
                      key={stage}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm transition-colors ${
                        done
                          ? 'border-[#C084FC]/30 bg-[#08020E] text-white'
                          : 'border-white/5 bg-[#08020E]/50 text-[#A69BB3]/50'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            done ? 'text-[#C084FC]' : 'text-white/15'
                          }`}
                        />
                        <span>{stage}</span>
                      </span>
                      <span className="font-mono text-[11px] text-[#A69BB3]">
                        {done ? 'OK' : 'Pending'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Live Computed Metrics */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10">
              <div className="rounded-xl border border-white/10 bg-[#08020E] p-3.5">
                <p className="text-[11px] text-[#A69BB3]">Clean Output Rows</p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-medium text-white tabular-nums">
                  {cleanRows}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#08020E] p-3.5">
                <p className="text-[11px] text-[#A69BB3]">Quality Score</p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-medium text-[#E9D5FF] tabular-nums">
                  {computedQuality}%
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#08020E] p-3.5">
                <p className="text-[11px] text-[#A69BB3]">Execution Time</p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-medium text-white tabular-nums">
                  {pipeline.duration}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
