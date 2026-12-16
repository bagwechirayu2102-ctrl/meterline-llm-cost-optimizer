
"use client";

import { useState } from "react";
import { modelPricing } from "@/lib/pricing";
import { parseWorkloadDescription } from "@/lib/intake";
import type {
  WorkloadLine,
  TaskType,
  QualityRequirement,
} from "@/lib/types";

interface IntakePanelProps {
  onAddWorkload: (workload: WorkloadLine) => void;
}

export default function IntakePanel({
  onAddWorkload,
}: IntakePanelProps) {
  const [description, setDescription] = useState("");
  const [draft, setDraft] = useState<WorkloadLine | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  const parseDescription = () => {
    const result = parseWorkloadDescription(description);
    setErrors(result.errors);
    setMessage(result.message);
    setDraft(result.workload ?? null);
  };

  const updateDraft = (
    field: keyof WorkloadLine,
    value: string | number
  ) => {
    setDraft((current) =>
      current ? { ...current, [field]: value } : null
    );
  };

  const addDraft = () => {
    if (!draft) return;

    onAddWorkload(draft);
    setDraft(null);
    setDescription("");
    setErrors([]);
    setMessage("Workload added successfully.");
  };

  const selectedModel = draft
    ? modelPricing.find((model) => model.id === draft.modelId)
    : undefined;

  const validDraft =
    !!selectedModel &&
    [
      draft?.requestsPerMonth,
      draft?.inputTokens,
      draft?.outputTokens,
      draft?.repeatedPrefixPercent,
      draft?.batchEligiblePercent,
    ].every((value) => typeof value === "number" && Number.isFinite(value)) &&
    draft!.requestsPerMonth >= 0 &&
    draft!.inputTokens >= 0 &&
    draft!.outputTokens >= 0 &&
    draft!.repeatedPrefixPercent >= 0 &&
    draft!.repeatedPrefixPercent <= 100 &&
    draft!.batchEligiblePercent >= 0 &&
    draft!.batchEligiblePercent <= 100;

  return (
    <section className="mb-10 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6">
      <div className="mb-5">
        <p className="text-sm font-semibold text-cyan-400">
          PLAIN-ENGLISH WORKLOAD INTAKE
        </p>
        <h3 className="mt-2 text-2xl font-bold">
          Describe your AI usage
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Describe your monthly requests, average input and output
          tokens, provider, and workload type. Review the extracted
          details before adding them.
        </p>
      </div>

      <textarea
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder="Example: I use OpenAI for chat with 50,000 requests per month, 2,000 input tokens per request and 500 output tokens per request. I need good enough quality."
        rows={4}
        maxLength={2000}
        className="w-full resize-y rounded-xl border border-white/10 bg-[#080d19] p-4 text-sm leading-6 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
      />

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          {description.length}/2000 characters
        </p>
        <button
          type="button"
          onClick={parseDescription}
          disabled={!description.trim()}
          className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Generate workload preview →
        </button>
      </div>

      {message && (
        <p className="mt-4 text-sm text-cyan-300">{message}</p>
      )}

      {errors.length > 0 && (
        <div className="mt-4 rounded-xl border border-red-400/20 bg-red-400/5 p-4">
          <p className="mb-2 text-sm font-semibold text-red-300">
            Please provide the missing details:
          </p>
          <ul className="list-inside list-disc space-y-1 text-sm text-red-200">
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {draft && (
        <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-[#080d19] p-5">
          <h4 className="text-lg font-bold">Review your workload</h4>
          <p className="mt-2 text-sm text-slate-400">
            Check the extracted values and edit anything that needs correcting.
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Provider / model
              </label>
              <select
                value={draft.modelId}
                onChange={(event) => updateDraft("modelId", event.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#101827] p-3 text-sm outline-none focus:border-cyan-400"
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
                Monthly requests
              </label>
              <input
                type="number"
                min="0"
                value={draft.requestsPerMonth}
                onChange={(event) => updateDraft("requestsPerMonth", Number(event.target.value))}
                className="w-full rounded-xl border border-white/10 bg-[#101827] p-3 outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Input tokens per request
              </label>
              <input
                type="number"
                min="0"
                value={draft.inputTokens}
                onChange={(event) => updateDraft("inputTokens", Number(event.target.value))}
                className="w-full rounded-xl border border-white/10 bg-[#101827] p-3 outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Output tokens per request
              </label>
              <input
                type="number"
                min="0"
                value={draft.outputTokens}
                onChange={(event) => updateDraft("outputTokens", Number(event.target.value))}
                className="w-full rounded-xl border border-white/10 bg-[#101827] p-3 outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Task type
              </label>
              <select
                value={draft.taskType}
                onChange={(event) => updateDraft("taskType", event.target.value as TaskType)}
                className="w-full rounded-xl border border-white/10 bg-[#101827] p-3 outline-none focus:border-cyan-400"
              >
                <option value="chat">Chat</option>
                <option value="classification">Classification</option>
                <option value="summarisation">Summarisation</option>
                <option value="code-generation">Code generation</option>
                <option value="rag">RAG / Q&A</option>
                <option value="agentic">Agentic / Multi-step</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Quality requirement
              </label>
              <select
                value={draft.qualityRequirement}
                onChange={(event) => updateDraft("qualityRequirement", event.target.value as QualityRequirement)}
                className="w-full rounded-xl border border-white/10 bg-[#101827] p-3 outline-none focus:border-cyan-400"
              >
                <option value="frontier">Frontier</option>
                <option value="good-enough">Good enough</option>
                <option value="cheapest">Cheapest</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Repeated prefix (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={draft.repeatedPrefixPercent}
                onChange={(event) => updateDraft("repeatedPrefixPercent", Number(event.target.value))}
                className="w-full rounded-xl border border-white/10 bg-[#101827] p-3 outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Batch eligible (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={draft.batchEligiblePercent}
                onChange={(event) => updateDraft("batchEligiblePercent", Number(event.target.value))}
                className="w-full rounded-xl border border-white/10 bg-[#101827] p-3 outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Selected model: {selectedModel?.name ?? "Unknown model"}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={addDraft}
              disabled={!validDraft}
              className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              + Add to workload calculator
            </button>
            <button
              type="button"
              onClick={() => {
                setDraft(null);
                setMessage("");
                setErrors([]);
              }}
              className="rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-slate-300 hover:bg-white/5"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <p className="mt-5 text-xs leading-5 text-amber-300">
        Prototype: this version uses a rule-based parser, not an external AI model. Review all extracted values before adding them.
      </p>
    </section>
  );
}
