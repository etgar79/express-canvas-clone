import { Suspense, lazy, useEffect, useState, type ComponentType } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { RouteRobots } from "@/components/RouteRobots";
import { HashScroll } from "@/components/HashScroll";
import { Bot } from "lucide-react";

const Diagnostics = lazy(() => import("./pages/Diagnostics"));
const TechDashboard = lazy(() => import("./pages/TechDashboard"));
const AiServices = lazy(() => import("./pages/AiServices"));
const ItMaintenance = lazy(() => import("./pages/ItMaintenance"));
const Support = lazy(() => import("./pages/Support"));
const Install = lazy(() => import("./pages/Install"));
const AccessibilityStatement = lazy(() => import("./pages/AccessibilityStatement"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Demo = lazy(() => import("./pages/Demo"));

const queryClient = new QueryClient();

const AppLoading = () => (
  <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
    <div className="text-sm text-muted-foreground">טוען...</div>
  </div>
);

/** הבוט (כ-1MB קוד) נטען רק כשמבקר פותח את הצ'אט – כך עמוד הבית נטען מהר. */
const DeferredAiChatBot = () => {
  const [AiChatBotComponent, setAiChatBotComponent] = useState<ComponentType<{ defaultOpen?: boolean }> | null>(null);
  const [loading, setLoading] = useState(false);

  const load = () => {
    if (AiChatBotComponent || loading) return;
    setLoading(true);
    import("@/components/AiChatBot")
      .then((module) => setAiChatBotComponent(() => module.AiChatBot))
      .catch((error) => {
        console.error("Failed to load AI chat bot:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (AiChatBotComponent) return;
    window.addEventListener("open-ai-chat", load);
    return () => window.removeEventListener("open-ai-chat", load);
  });

  if (AiChatBotComponent) return <AiChatBotComponent defaultOpen />;
  return (
    <button
      type="button"
      onClick={load}
      onMouseEnter={() => import("@/components/AiChatBot")}
      className="ai-chat-fab fixed bottom-4 right-3 lg:bottom-6 lg:right-6 z-50 p-3 lg:p-4 rounded-full shadow-2xl shadow-black/25 ring-2 ring-white/20 transition-transform duration-300 hover:scale-105 bg-navy-900 text-orange-300"
      aria-label="פתח צ'אט"
      aria-busy={loading}
    >
      <Bot className={`h-7 w-7 ${loading ? "animate-pulse" : ""}`} aria-hidden="true" />
    </button>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <RouteRobots />
        <HashScroll />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route
            path="/diagnostics"
            element={
              <Suspense fallback={<AppLoading />}>
                <Diagnostics />
              </Suspense>
            }
          />
          <Route
            path="/tech-dashboard"
            element={
              <Suspense fallback={<AppLoading />}>
                <TechDashboard />
              </Suspense>
            }
          />
          <Route
            path="/ai-services"
            element={
              <Suspense fallback={<AppLoading />}>
                <AiServices />
              </Suspense>
            }
          />
          <Route path="/it-maintenance" element={<Suspense fallback={<AppLoading />}><ItMaintenance /></Suspense>} />
          <Route path="/install" element={<Suspense fallback={<AppLoading />}><Install /></Suspense>} />
          <Route
            path="/support"
            element={
              <Suspense fallback={<AppLoading />}>
                <Support />
              </Suspense>
            }
          />
          <Route
            path="/accessibility"
            element={
              <Suspense fallback={<AppLoading />}>
                <AccessibilityStatement />
              </Suspense>
            }
          />
          <Route
            path="/privacy"
            element={
              <Suspense fallback={<AppLoading />}>
                <PrivacyPolicy />
              </Suspense>
            }
          />
          <Route path="/demo" element={<Suspense fallback={<AppLoading />}><Demo /></Suspense>} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <DeferredAiChatBot />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
