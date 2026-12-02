import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { IntegrationsList } from "../../../src/components/integrations/IntegrationsList";
import { mockProviders } from "../../../src/mockData";
import type { Integration } from "../../../src/types";

function renderList(integration: Partial<Integration>) {
  const integrations: Integration[] = [
    {
      provider: "SonarCloud",
      apiKey: "sonar_12345678901234567890",
      status: "Active",
      lastUsage: "2026-12-01T10:00:00Z",
      lastError: "",
      last_check: "2026-12-01T10:00:00Z",
      ...integration,
    },
  ];

  render(
    <IntegrationsList
      integrations={integrations}
      providers={mockProviders}
      showApiKey={{}}
      onToggleApiKeyVisibility={() => {}}
      onRemove={() => {}}
    />,
  );
}

describe("IntegrationsList", () => {
  it("shows the date of the last error next to it", () => {
    const lastErrorAt = "2026-12-02T20:30:00Z";
    renderList({
      status: "Error",
      lastError:
        "Invalid GitHub response. HTTP Status Code: 401 - Bad credentials",
      lastErrorAt,
    });

    expect(screen.getByText(/Bad credentials/)).toBeInTheDocument();
    expect(screen.getByTestId("integration-last-error-at")).toHaveTextContent(
      new Date(lastErrorAt).toLocaleString(),
    );
  });

  it("shows no error date when there was no error", () => {
    renderList({ lastErrorAt: null });

    expect(screen.getByText("None")).toBeInTheDocument();
    expect(
      screen.queryByTestId("integration-last-error-at"),
    ).not.toBeInTheDocument();
  });
});
