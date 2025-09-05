import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Router, Route } from 'wouter';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/lib/theme';
import { WebSocketProvider } from '@/lib/websocket';
import Dashboard from '@/pages/Dashboard';
import NotFound from '@/pages/not-found';
import '@/index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WebSocketProvider>
        <ThemeProvider>
          <div className="min-h-screen bg-background text-foreground">
            <Router>
              <Route path="/" component={Dashboard} />
              <Route path="/dashboard" component={Dashboard} />
              <Route component={NotFound} />
            </Router>
            <Toaster />
          </div>
        </ThemeProvider>
      </WebSocketProvider>
    </QueryClientProvider>
  );
}

export default App;
