
"use client";

import { useEffect, useState } from "react";
import { modelPricing } from "@/lib/pricing";
import { calculateTotalCost } from "@/lib/calculator";
import { getModelRecommendations } from "@/lib/optimizer";
import IntakePanel from "./IntakePanel";
import type {
  WorkloadLine,
  TaskType,
  QualityRequirement,
} from "@/lib/types";
import { calculateCombinedOptimization } from "@/lib/combinedOptimizer";

const createWorkload = (id: string): WorkloadLine => ({
  id,
  modelId: modelPricing[0].id,
  requestsPerMonth: 10000,
  inputTokens: 1000,
  outputTokens: 500,
  taskType: "chat",
  qualityRequirement: "good-enough",
  repeatedPrefixPercent: 0,
  batchEligiblePercent: 0,
});

export default function Home() {
  const [workloads, setWorkloads] = useState<WorkloadLine[]>([
    createWorkload("workload-1"),
  ]);

  const [nextId, setNextId] = useState(2);
  const [isLoaded, setIsLoaded] = useState(false);

  // Restore saved workloads without synchronous state updates in the effect.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedData = localStorage.getItem("meterline-workloads");

        if (savedData) {
          const parsedData = JSON.parse(savedData);

          if (
            Array.isArray(parsedData.workloads) &&
            typeof parsedData.nextId === "number"
          ) {
            setWorkloads(parsedData.workloads);
            setNextId(parsedData.nextId);
          }
        }
      } catch {
        console.error("Could not load saved workloads.");
      } finally {
        setIsLoaded(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  // Save workloads whenever they change after initial loading.
  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem(
      "meterline-workloads",
      JSON.stringify({ workloads, nextId })
    );
  }, [workloads, nextId, isLoaded]);

  const updateWorkload = (
    id: string,
    field: keyof WorkloadLine,
    value: string | number
  ) => {
    setWorkloads((current) =>
      current.map((workload) =>
        workload.id === id
          ? { ...workload, [field]: value }
          : workload
      )
    );
  };

  const addWorkload = () => {
    setWorkloads((current) => [
      ...current,
      createWorkload(`workload-${nextId}`),
    ]);

    setNextId((current) => current + 1);
  };

  const removeWorkload = (id: string) => {
    setWorkloads((current) =>
      current.filter((workload) => workload.id !== id)
    );
  };

  const isValid =
    workloads.length > 0 &&
    workloads.every(
      (workload) =>
        [
          workload.requestsPerMonth,
          workload.inputTokens,
          workload.outputTokens,
          workload.repeatedPrefixPercent,
          workload.batchEligiblePercent,
        ].every(Number.isFinite) &&
        workload.requestsPerMonth >= 0 &&
        workload.inputTokens >= 0 &&
        workload.outputTokens >= 0 &&
        workload.repeatedPrefixPercent >= 0 &&
        workload.repeatedPrefixPercent <= 100 &&
        workload.batchEligiblePercent >= 0 &&
        workload.batchEligiblePercent <= 100
    );

  let totalCost = 0;

  if (isValid) {
    try {
      totalCost = calculateTotalCost(workloads);
    } catch {
      totalCost = 0;
    }
  }

  const recommendations = isValid
    ? workloads.map((workload) => ({
        workload,
        models: getModelRecommendations(workload, modelPricing),
      }))
    : [];

  const optimizationResults = isValid
    ? workloads.map((workload) => {
        const currentModel = modelPricing.find(
          (model) => model.id === workload.modelId
        );

        if (!currentModel) {
          return null;
        }

        return {
          workload,
          result: calculateCombinedOptimization({
            workload,
            model: currentModel,
          }),
        };
      })
    : [];

  const validOptimizationResults = optimizationResults.filter(
    (item): item is NonNullable<typeof item> => item !== null
  );

  const totalOptimizedCost = Number(
    validOptimizationResults
      .reduce(
        (total, item) =>
          total + item.result.optimizedMonthlyCost,
        0
      )
      .toFixed(2)
  );

  const totalOptimizationSavings = Number(
    validOptimizationResults
      .reduce(
        (total, item) =>
          total + item.result.totalMonthlySavings,
        0
      )
      .toFixed(2)
  );

  const annualOptimizationSavings = Number(
    (totalOptimizationSavings * 12).toFixed(2)
  );

  return (
    <main className="min-h-screen bg-[#080d19] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-8 py-5">
        <h1 className="text-2xl font-bold tracking-tight">
          meter<span className="text-cyan-400">line.</span>
        </h1>

        <div className="hidden gap-8 text-sm text-slate-400 md:flex">
          <a href="#features" className="hover:text-white">
            Features
          </a>
          <a href="#optimizer" className="hover:text-white">
            Optimizer
          </a>
          <a href="#about" className="hover:text-white">
            About
          </a>
        </div>

        <a
          href="#optimizer"
          className="rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950"
        >
          Get started →
        </a>
      </nav>

      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <div className="mb-7 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-300">
          ✦ INTELLIGENT AI COST OPTIMIZATION
        </div>

        <h2 className="mx-auto max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
          Stop overpaying for
          <span className="block text-cyan-400">
            artificial intelligence.
          </span>
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-400">
          Discover smarter LLM choices, optimize your AI workload,
          and reduce API spending without sacrificing performance.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#optimizer"
            className="rounded-xl bg-cyan-400 px-7 py-4 font-bold text-slate-950"
          >
            Optimize my costs →
          </a>

          <a
            href="#features"
            className="rounded-xl border border-white/15 px-7 py-4 font-semibold"
          >
            Explore features
          </a>
        </div>
      </section>

      <section
        id="features"
        className="mx-auto grid max-w-6xl gap-5 px-6 pb-24 md:grid-cols-3"
      >
        {[
          {
            icon: "◈",
            title: "Smart analysis",
            desc: "Understand your AI workload and identify expensive usage patterns.",
          },
          {
            icon: "↗",
            title: "Cost optimization",
            desc: "Explore alternative models and discover potential savings.",
          },
          {
            icon: "◎",
            title: "Clear insights",
            desc: "View your spending and optimization opportunities in one place.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
          >
            <div className="mb-5 text-3xl text-cyan-400">
              {item.icon}
            </div>
            <h3 className="mb-3 text-xl font-bold">
              {item.title}
            </h3>
            <p className="leading-7 text-slate-400">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      <section
        id="optimizer"
        className="mx-auto max-w-6xl px-6 pb-28"
      >
        <div className="rounded-3xl border border-white/10 bg-[#101827] p-7 md:p-10">
          <div className="mb-8">
            <p className="text-sm font-semibold text-cyan-400">
              WORKLOAD ANALYZER
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              Analyze your AI workloads
            </h2>

            <p className="mt-3 text-slate-400">
              Add one or more workloads to calculate your current
              estimated monthly API costs.
            </p>
          </div>
<IntakePanel
  onAddWorkload={(workload) => {
    setWorkloads((current) => [...current, workload]);
  }}
/>
          <div className="space-y-7">
            {workloads.map((workload, index) => (
              <div
                key={workload.id}
                className="rounded-2xl border border-white/10 bg-[#080d19] p-6"
              >
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-lg font-bold">
                    Workload {index + 1}
                  </h3>

                  {workloads.length > 1 && (
                    <button
                      onClick={() => removeWorkload(workload.id)}
                      className="text-sm text-red-400 hover:text-red-300"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      Current provider / model
                    </label>

                    <select
                      value={workload.modelId}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "modelId",
                          e.target.value
                        )
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#101827] p-3 outline-none focus:border-cyan-400"
                    >
                      {modelPricing.map((model) => (
                        <option key={model.id} value={model.id}>
                          {model.provider} — {model.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      Monthly API requests
                    </label>

                    <input
                      type="number"
                      min="0"
                      value={workload.requestsPerMonth}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "requestsPerMonth",
                          Number(e.target.value)
                        )
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#101827] p-3 outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      Average input tokens per request
                    </label>

                    <input
                      type="number"
                      min="0"
                      value={workload.inputTokens}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "inputTokens",
                          Number(e.target.value)
                        )
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#101827] p-3 outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      Average output tokens per request
                    </label>

                    <input
                      type="number"
                      min="0"
                      value={workload.outputTokens}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "outputTokens",
                          Number(e.target.value)
                        )
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#101827] p-3 outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      Task type
                    </label>

                    <select
                      value={workload.taskType}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "taskType",
                          e.target.value as TaskType
                        )
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#101827] p-3 outline-none focus:border-cyan-400"
                    >
                      <option value="chat">Chat</option>
                      <option value="classification">
                        Classification / Extraction
                      </option>
                      <option value="summarisation">
                        Summarisation
                      </option>
                      <option value="code-generation">
                        Code generation
                      </option>
                      <option value="rag">RAG / Q&A</option>
                      <option value="agentic">
                        Agentic / Multi-step
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      Quality requirement
                    </label>

                    <select
                      value={workload.qualityRequirement}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "qualityRequirement",
                          e.target.value as QualityRequirement
                        )
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#101827] p-3 outline-none focus:border-cyan-400"
                    >
                      <option value="frontier">
                        Must stay frontier
                      </option>
                      <option value="good-enough">
                        Good enough quality
                      </option>
                      <option value="cheapest">
                        Cheapest that works
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      Repeated prompt prefix (%)
                    </label>

                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={workload.repeatedPrefixPercent}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "repeatedPrefixPercent",
                          Number(e.target.value)
                        )
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#101827] p-3 outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      Requests that can wait up to 24 hours (%)
                    </label>

                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={workload.batchEligiblePercent}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "batchEligiblePercent",
                          Number(e.target.value)
                        )
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#101827] p-3 outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={addWorkload}
            className="mt-6 rounded-xl border border-cyan-400/40 px-5 py-3 font-semibold text-cyan-300 hover:bg-cyan-400/10"
          >
            + Add another workload
          </button>

          <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.06] p-7">
            <p className="text-sm text-slate-400">
              Estimated current monthly API cost
            </p>

            <p className="mt-3 text-5xl font-bold text-cyan-400">
              {isValid ? `$${totalCost.toFixed(2)}` : "Invalid input"}
            </p>

            <p className="mt-3 text-sm text-slate-400">
              Calculated from the currently configured model prices.
              These prices are provisional and must be verified against
              official provider pricing before treating this estimate
              as authoritative.
            </p>

            <div className="mt-6 border-t border-white/10 pt-5 text-sm text-slate-300">
              Total workloads: {workloads.length}
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-8">
            <p className="text-sm font-semibold text-cyan-400">
              OPTIMIZATION RECOMMENDATIONS
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              Find a cheaper model
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Recommendations are ranked by estimated monthly API cost.
            </p>

            {recommendations.map(({ workload, models }, index) => (
              <div
                key={workload.id}
                className="mt-6 rounded-2xl border border-white/10 bg-[#080d19] p-6"
              >
                <h4 className="font-bold">
                  Workload {index + 1}
                </h4>

                {models.length === 0 ? (
                  <p className="mt-4 text-sm text-amber-300">
                    No eligible tiered models are currently available.
                    The model catalogue needs to be completed before
                    recommendations can be generated.
                  </p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {models.slice(0, 3).map((item) => (
                      <div
                        key={item.model.id}
                        className="rounded-xl border border-white/10 p-4"
                      >
                        <div className="flex flex-wrap justify-between gap-3">
                          <div>
                            <p className="font-semibold">
                              {item.model.name}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              {item.reason}
                            </p>

                            <p className="text-sm text-slate-400">
                              {item.model.provider} · {item.model.tier}
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="font-bold text-cyan-400">
                              ${item.monthlyCost.toFixed(2)}/mo
                            </p>

                            <p className="text-xs text-slate-400">
                              Estimated savings: ${item.savings.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <p className="text-sm font-semibold text-cyan-400">
              COST SAVINGS ANALYSIS
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              Optimize your API spending
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Estimated savings from the configured optimization
              scenarios for each workload.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-[#080d19] p-5">
                <p className="text-sm text-slate-400">
                  Current monthly cost
                </p>
                <p className="mt-3 text-2xl font-bold">
                  ${isValid ? totalCost.toFixed(2) : "—"}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#080d19] p-5">
                <p className="text-sm text-slate-400">
                  Optimized monthly cost
                </p>
                <p className="mt-3 text-2xl font-bold text-cyan-400">
                  {isValid
                    ? `$${totalOptimizedCost.toFixed(2)}`
                    : "—"}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#080d19] p-5">
                <p className="text-sm text-slate-400">
                  Estimated monthly savings
                </p>
                <p className="mt-3 text-2xl font-bold text-green-400">
                  {isValid
                    ? `$${totalOptimizationSavings.toFixed(2)}`
                    : "—"}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-6">
              <p className="text-sm text-slate-400">
                Estimated annual savings
              </p>

              <p className="mt-2 text-3xl font-bold text-cyan-400">
                {isValid
                  ? `$${annualOptimizationSavings.toFixed(2)}`
                  : "—"}
              </p>
            </div>

            {validOptimizationResults.map(({ workload, result }, index) => (
              <div
                key={workload.id}
                className="mt-6 rounded-2xl border border-white/10 bg-[#080d19] p-6"
              >
                <h4 className="font-bold">
                  Workload {index + 1} — Savings breakdown
                </h4>

                {result.breakdown.length === 0 ? (
                  <p className="mt-4 text-sm text-slate-400">
                    No savings were calculated for the currently
                    eligible optimization options.
                  </p>
                ) : (
                  <div className="mt-4 space-y-4">
                    {result.breakdown.map((item) => (
                      <div
                        key={item.name}
                        className="flex flex-wrap justify-between gap-3 border-b border-white/10 pb-4"
                      >
                        <div>
                          <p className="font-semibold">
                            {item.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {item.reason}
                          </p>
                        </div>

                        <p className="font-bold text-cyan-400">
                          ${item.monthlySavings.toFixed(2)}/mo
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex justify-between gap-3 text-sm">
                  <span className="text-slate-400">
                    Estimated optimized cost
                  </span>
                  <span className="font-bold">
                    ${result.optimizedMonthlyCost.toFixed(2)}/mo
                  </span>
                </div>
              </div>
            ))}

            <p className="mt-5 text-xs leading-6 text-amber-300">
              Important: These are scenario estimates, not guaranteed
              savings. The committed-capacity calculation assumes a
              generic 20% discount and may not be available from every
              provider. Cache and batch savings depend on provider
              eligibility, pricing, and actual workload conditions.
            </p>
          </div>
        </div>
      </section>

      <footer
        id="about"
        className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500"
      >
        © 2026 Meterline. Smarter AI spending starts here.
      </footer>
    </main>
  );
}
