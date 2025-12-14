import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CEODashboard from "./pages/CEODashboard";
import GrowthDashboard from "./pages/GrowthDashboard";
import ProductDashboard from "./pages/ProductDashboard";
import FrictionAnalysis from "./pages/FrictionAnalysis";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CEODashboard />} />
          <Route path="/growth" element={<GrowthDashboard />} />
          <Route path="/product" element={<ProductDashboard />} />
          <Route path="/friction" element={<FrictionAnalysis />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
