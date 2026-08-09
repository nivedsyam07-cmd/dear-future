import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserRound } from "lucide-react";

const NAME_KEY = "dear-future-user-name";

export function getStoredName(): string {
  try {
    return localStorage.getItem(NAME_KEY) || "";
  } catch {
    return "";
  }
}

// Shows only on someone's very first visit to this device/browser — once a
// name is saved, this never appears again here.
export function NameCapturePopup() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    const existing = getStoredName();
    if (!existing) {
      setOpen(true);
    }
  }, []);

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    try {
      localStorage.setItem(NAME_KEY, trimmed);
    } catch {
      // ignore storage failures
    }
    setOpen(false);
  };

  return (
    <Dialog open={open}>
      <DialogContent
        className="max-w-[340px] text-center sm:text-center [&>button]:hidden"
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader className="items-center">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
            <UserRound className="w-5 h-5 text-primary" />
          </div>
          <DialogTitle className="text-center">What should we call you?</DialogTitle>
          <DialogDescription className="text-center leading-relaxed">
            Just your first name — this stays on your device and is only
            used to personalize the app.
          </DialogDescription>
        </DialogHeader>

        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          autoFocus
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSave();
          }}
        />

        <DialogFooter className="sm:justify-center">
          <Button
            onClick={handleSave}
            disabled={!name.trim()}
            className="w-full sm:w-auto"
          >
            Continue
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
