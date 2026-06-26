"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";
import { SidebarPanel } from "@/components/Sidebar/SidebarPanel";
import { CameraToolbar } from "@/components/Toolbar/CameraToolbar";
import { CanvasEmptyState } from "@/components/UI/CanvasEmptyState";
import { CanvasErrorFallback } from "@/components/UI/CanvasErrorFallback";
import { LoadingOverlay } from "@/components/UI/LoadingOverlay";
import { ToastContainer } from "@/components/UI/ToastContainer";

const ViewerCanvas = dynamic(() => import("@/components/Canvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center bg-[#1a1a2e]">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-zinc-600 border-t-blue-500" />
    </div>
  ),
});

interface CanvasErrorBoundaryState {
  error: Error | null;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode },
  CanvasErrorBoundaryState
> {
  state: CanvasErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <CanvasErrorFallback
          error={this.state.error}
          reset={() => this.setState({ error: null })}
        />
      );
    }
    return this.props.children;
  }
}

function MenuIcon() {
  return (
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 6h16M4 12h16M4 18h16"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  );
}

export function ViewerLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  return (
    <div className="flex h-dvh w-screen overflow-hidden bg-zinc-950 text-zinc-100">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close panel"
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[1px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(100vw-2.5rem,20rem)] flex-col border-r border-zinc-800 bg-zinc-900 shadow-2xl transition-transform duration-200 ease-out lg:relative lg:z-auto lg:w-72 lg:shrink-0 lg:translate-x-0 lg:shadow-none ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-start justify-between gap-2 border-b border-zinc-800 px-3 py-3 sm:px-4">
          <div className="min-w-0">
            <h1 className="text-sm font-semibold tracking-wide text-zinc-100">
              3D Viewer
            </h1>
            <p className="mt-0.5 text-xs text-zinc-500">
              Upload or load dental STL assets
            </p>
          </div>
          <button
            type="button"
            className="shrink-0 rounded-md p-1.5 text-zinc-400 hover:bg-zinc-800 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <CloseIcon />
          </button>
        </div>
        <SidebarPanel />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex shrink-0 items-center gap-2 border-b border-zinc-800 bg-zinc-900 px-2 py-2 sm:px-4">
          <button
            type="button"
            className="shrink-0 rounded-md border border-zinc-700 bg-zinc-800 p-2 text-zinc-300 hover:bg-zinc-700 lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open panels"
          >
            <MenuIcon />
          </button>
          <div className="min-w-0 flex-1 overflow-x-auto [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden">
            <CameraToolbar />
          </div>
        </header>

        <main className="relative min-h-0 flex-1 bg-[#1a1a2e]">
          <CanvasErrorBoundary>
            <ViewerCanvas />
          </CanvasErrorBoundary>
          <CanvasEmptyState />
          <LoadingOverlay />
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}
