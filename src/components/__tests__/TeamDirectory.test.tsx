import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SEED_MEMBERS } from "@/data/members.seed";
import { TeamDirectory } from "@/components/TeamDirectory";

describe("TeamDirectory", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders loading state then all 4 members, filters by role, and opens detail modal", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = typeof input === "string" ? input : input.toString();
      if (url === "/api/members") {
        return new Response(
          JSON.stringify({ members: SEED_MEMBERS, total: SEED_MEMBERS.length }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      if (url.startsWith("/api/members/")) {
        const id = decodeURIComponent(url.replace("/api/members/", ""));
        const member = SEED_MEMBERS.find((m) => m.id === id);
        return new Response(JSON.stringify({ member }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response(null, { status: 404 });
    });
    vi.stubGlobal("fetch", fetchMock);

    const user = userEvent.setup();
    render(<TeamDirectory />);

    expect(screen.getByLabelText("Đang tải danh sách thành viên")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("Hoàng Quốc Thành")).toBeInTheDocument();
    });
    expect(screen.getByText("Nguyễn Minh Anh")).toBeInTheDocument();
    expect(screen.getByText("Trần Gia Huy")).toBeInTheDocument();
    expect(screen.getByText("Lê Đức Mạnh")).toBeInTheDocument();

    // Role filter: FE only
    await user.click(screen.getByRole("button", { name: "FE" }));
    expect(screen.getByText("Trần Gia Huy")).toBeInTheDocument();
    expect(screen.queryByText("Hoàng Quốc Thành")).not.toBeInTheDocument();

    // Reset to All
    await user.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByText("Hoàng Quốc Thành")).toBeInTheDocument();

    // Open detail modal for first visible card
    const detailButtons = screen.getAllByRole("button", { name: /Xem chi tiết/i });
    await user.click(detailButtons[0]!);

    await waitFor(() => {
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(screen.getByText("Kinh nghiệm & Định hướng")).toBeInTheDocument();
    });

    // Close modal via close button
    await user.click(screen.getByRole("button", { name: "Đóng hồ sơ chi tiết" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows friendly error state and retries on failure", async () => {
    let attempt = 0;
    const fetchMock = vi.fn(async () => {
      attempt += 1;
      if (attempt === 1) {
        return new Response("Internal Server Error", { status: 500 });
      }
      return new Response(
        JSON.stringify({ members: SEED_MEMBERS, total: SEED_MEMBERS.length }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    });
    vi.stubGlobal("fetch", fetchMock);

    const user = userEvent.setup();
    render(<TeamDirectory />);

    await waitFor(() => {
      expect(screen.getByRole("alert")).toBeInTheDocument();
      expect(screen.getByText("Không thể tải dữ liệu thành viên")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /Thử lại/i }));

    await waitFor(() => {
      expect(screen.getByText("Hoàng Quốc Thành")).toBeInTheDocument();
    });
  });
});
