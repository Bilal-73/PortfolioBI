import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ResumeDialog } from "@/components/ResumeDialog";
import { CommandPalette } from "@/components/Search";
import { Chatbot } from "@/components/Chatbot";
import Index from "./pages/Index";
import CaseStudy from "./pages/CaseStudy";
import PaidProjects from "./pages/PaidProjects";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

/** Start each new page at the top, unless the link points at a section. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner theme="dark" position="bottom-center" />
      <ResumeDialog />
      <BrowserRouter>
        <ScrollToTop />
        <CommandPalette />
        <Chatbot />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/work/:id" element={<CaseStudy />} />
          <Route path="/paid-projects" element={<PaidProjects />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
