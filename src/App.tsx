import { useEffect } from "react";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";

import AuthMenu from "@/pages/AuthMenu";
import Signup from "@/pages/Signup";
import Login from "@/pages/Login";

// Worker pages
import WorkerHome from "@/pages/worker/WorkerHome";
import WorkerVerification from "@/pages/worker/WorkerVerification";
import WorkerProfile from "@/pages/worker/WorkerProfile";

// Guard
import { RequireVerifiedWorker } from "@/routes/RequireVerifiedWorker";


import AdminHome from "@/pages/admin/AdminHome";
import { RequireAdmin } from "@/routes/RequireAdmin";

const queryClient = new QueryClient();

export default function App() {
  // ✅ TEST SUPABASE
  

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
          <Toaster />
          <Sonner />

          <BrowserRouter>
            <Routes>
              {/* HOME */}
              <Route path="/" element={<Index />} />

              {/* AUTH */}
              <Route path="/auth" element={<AuthMenu />} />
              <Route path="/auth/signup" element={<Signup />} />
              <Route path="/auth/login" element={<Login />} />

              {/* WORKER */}
              <Route path="/worker" element={<WorkerHome />} />
              <Route
                path="/worker/verification"
                element={<WorkerVerification />}
              />

              {/* WORKER (protegido) */}
              <Route
                path="/worker/profile"
                element={
                  <RequireVerifiedWorker>
                    <WorkerProfile />
                  </RequireVerifiedWorker>
                }
              />
              <Route
  path="/admin"
  element={
    <RequireAdmin>
      <AdminHome />
    </RequireAdmin>
  }
/>

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
