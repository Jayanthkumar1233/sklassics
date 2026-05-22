import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Landing from "./pages/Landing.tsx";
import Index from "./pages/Index.tsx";
import Profiles from "./pages/Profiles.tsx";
import WebDesigns from "./pages/WebDesigns.tsx";
import Works from "./pages/Works.tsx";
import Contact from "./pages/Contact.tsx";
import AboutUs from "./pages/AboutUs.tsx";
import AIProjects from "./pages/AIProjects.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/wedding" element={<Index />} />
          <Route path="/profiles" element={<Profiles />} />
          <Route path="/web-designs" element={<WebDesigns />} />
          <Route path="/works" element={<Works />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/ai-projects" element={<AIProjects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
