import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Route, Switch, Router as WouterRouter } from "wouter";

import { AppShell } from "@/components/layout/app-shell";
import { DeviceStorageNotice } from "@/components/device-storage-notice";
import { NameCapturePopup } from "@/components/src/components/name-capture-popup";
import Home from "@/pages/home";
import NewEntry from "@/pages/new";
import RevealEntry from "@/pages/reveal";
import Insights from "@/pages/insights";
import History from "@/pages/history";
import CheckIn from "@/pages/checkin";

const queryClient = new QueryClient();

function Router() {
  return (
    <AppShell>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/new" component={NewEntry} />
        <Route path="/reveal/:id" component={RevealEntry} />
        <Route path="/insights" component={Insights} />
        <Route path="/history" component={History} />
        <Route path="/checkin" component={CheckIn} />
        <Route component={NotFound} />
      </Switch>
    </AppShell>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <NameCapturePopup />
        <DeviceStorageNotice />
        <Toaster />
        <Analytics />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
