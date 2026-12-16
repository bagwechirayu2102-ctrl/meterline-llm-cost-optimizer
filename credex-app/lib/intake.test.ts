
import { describe, it, expect } from "vitest";
import { parseWorkloadDescription } from "./intake";

describe("parseWorkloadDescription", () => {
  it("parses a complete workload description", () => {
    const result = parseWorkloadDescription(
      "I need 10000 requests per month, 2000 input tokens per request and 500 output tokens per request using OpenAI."
    );

    expect(result.success).toBe(true);
    expect(result.workload?.requestsPerMonth).toBe(10000);
    expect(result.workload?.inputTokens).toBe(2000);
    expect(result.workload?.outputTokens).toBe(500);
    expect(result.workload?.modelId).toBeTruthy();
    expect(result.errors).toHaveLength(0);
  });

  it("detects classification tasks", () => {
    const result = parseWorkloadDescription(
      "1000 requests per month, 100 input tokens per request, 50 output tokens per request for classification."
    );

    expect(result.workload?.taskType).toBe("classification");
  });

  it("detects summarisation tasks", () => {
    const result = parseWorkloadDescription(
      "1000 requests per month, 100 input tokens per request, 50 output tokens per request for summarisation."
    );

    expect(result.workload?.taskType).toBe("summarisation");
  });

  it("detects code generation tasks", () => {
    const result = parseWorkloadDescription(
      "1000 requests per month, 100 input tokens per request, 50 output tokens per request for code generation."
    );

    expect(result.workload?.taskType).toBe("code-generation");
  });

  it("detects RAG tasks", () => {
    const result = parseWorkloadDescription(
      "1000 requests per month, 100 input tokens per request, 50 output tokens per request for RAG."
    );

    expect(result.workload?.taskType).toBe("rag");
  });

  it("detects agentic tasks", () => {
    const result = parseWorkloadDescription(
      "1000 requests per month, 100 input tokens per request, 50 output tokens per request for agentic workflows."
    );

    expect(result.workload?.taskType).toBe("agentic");
  });

  it("detects cheapest quality requirement", () => {
    const result = parseWorkloadDescription(
      "I want the cheapest option for 1000 requests per month, 100 input tokens per request and 50 output tokens per request."
    );

    expect(result.workload?.qualityRequirement).toBe("cheapest");
  });

  it("detects frontier quality requirement", () => {
    const result = parseWorkloadDescription(
      "I need highest quality for 1000 requests per month, 100 input tokens per request and 50 output tokens per request."
    );

    expect(result.workload?.qualityRequirement).toBe("frontier");
  });

  it("rejects an empty description", () => {
    const result = parseWorkloadDescription("");

    expect(result.success).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it("rejects a description missing request volume", () => {
    const result = parseWorkloadDescription(
      "2000 input tokens per request and 500 output tokens per request."
    );

    expect(result.success).toBe(false);
    expect(result.errors).toContain("Specify requests per month.");
  });

  it("rejects a description missing input tokens", () => {
    const result = parseWorkloadDescription(
      "10000 requests per month and 500 output tokens per request."
    );

    expect(result.success).toBe(false);
    expect(result.errors).toContain("Specify input tokens per request.");
  });

  it("rejects a description missing output tokens", () => {
    const result = parseWorkloadDescription(
      "10000 requests per month and 2000 input tokens per request."
    );

    expect(result.success).toBe(false);
    expect(result.errors).toContain("Specify output tokens per request.");
  });
});
