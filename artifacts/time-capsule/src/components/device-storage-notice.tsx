import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MonitorSmartphone } from "lucide-react";

// Shows once per fresh app open (not persisted across reloads on purpose —
// the user should be reminded every time they come back to the site).
export function DeviceStorageNotice() {
  const [open, setOpen] = useState(true);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-[340px] text-center sm:text-center">
        <DialogHeader className="items-center">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
            <MonitorSmartphone className="w-5 h-5 text-primary" />
          </div>
          <DialogTitle className="text-center">
            Your data stays on this device
          </DialogTitle>
          <DialogDescription className="text-center leading-relaxed">
            Everything you enter is saved only on this device, in this browser.
            Opening the site on another phone, computer, or browser won't show
            what you've saved here.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="sm:justify-center">
          <Button onClick={() => setOpen(false)} className="w-full sm:w-auto">
            Got it
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
