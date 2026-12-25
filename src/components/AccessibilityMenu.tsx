import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Accessibility, Plus, Minus, Eye, Link2, Moon, Sun, CirclePause, CirclePlay } from "lucide-react";
import { setMotionOff, useMotionOff } from "@/lib/motion";

export const AccessibilityMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [fontSize, setFontSize] = useState(100);
  const [highContrast, setHighContrast] = useState(false);
  const [highlightLinks, setHighlightLinks] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const motionOff = useMotionOff();

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}%`;
  }, [fontSize]);

  useEffect(() => {
    if (highContrast) {
      document.body.classList.add("high-contrast");
    } else {
      document.body.classList.remove("high-contrast");
    }
  }, [highContrast]);

  useEffect(() => {
    if (highlightLinks) {
      document.body.classList.add("highlight-links");
    } else {
      document.body.classList.remove("highlight-links");
    }
  }, [highlightLinks]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const resetAll = () => {
    setFontSize(100);
    setHighContrast(false);
    setHighlightLinks(false);
    setIsDark(false);
    setMotionOff(false);
  };

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-[84px] left-3 lg:bottom-24 lg:left-6 z-50 h-12 w-12 lg:h-14 lg:w-14 rounded-full bg-primary text-white shadow-lg shadow-black/25 ring-2 ring-white/20 hover:bg-primary/90"
        aria-label="פתח תפריט נגישות"
      >
        <Accessibility className="h-6 w-6" />
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-lg">
              <Accessibility className="h-5 w-5 text-accent" />
              תפריט נגישות
            </DialogTitle>
            <DialogDescription>
              התאימו את האתר לצרכים שלכם: גודל טקסט, ניגודיות, הדגשת קישורים, עצירת אנימציות ומצב תצוגה.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Font Size */}
            <div>
              <label className="text-sm font-medium mb-2 block" htmlFor="a11y-fontsize-label">
                גודל טקסט
              </label>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setFontSize(Math.max(80, fontSize - 10))}
                  aria-label="הקטינו טקסט"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span id="a11y-fontsize-label" className="text-sm flex-1 text-center" aria-live="polite">
                  {fontSize}%
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setFontSize(Math.min(150, fontSize + 10))}
                  aria-label="הגדילו טקסט"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* High Contrast */}
            <Button
              variant={highContrast ? "default" : "outline"}
              className="w-full justify-start"
              onClick={() => setHighContrast(!highContrast)}
              aria-pressed={highContrast}
            >
              <Eye className="h-4 w-4 ml-2" />
              ניגודיות גבוהה
            </Button>

            {/* Highlight Links */}
            <Button
              variant={highlightLinks ? "default" : "outline"}
              className="w-full justify-start"
              onClick={() => setHighlightLinks(!highlightLinks)}
              aria-pressed={highlightLinks}
            >
              <Link2 className="h-4 w-4 ml-2" />
              הדגישו קישורים
            </Button>

            {/* Stop motion */}
            <Button
              variant={motionOff ? "default" : "outline"}
              className="w-full justify-start"
              onClick={() => setMotionOff(!motionOff)}
              aria-pressed={motionOff}
            >
              {motionOff ? <CirclePlay className="h-4 w-4 ml-2" /> : <CirclePause className="h-4 w-4 ml-2" />}
              עצירת אנימציות
            </Button>

            {/* Dark Mode */}
            <Button
              variant={isDark ? "default" : "outline"}
              className="w-full justify-start"
              onClick={() => setIsDark(!isDark)}
              aria-pressed={isDark}
            >
              {isDark ? <Sun className="h-4 w-4 ml-2" /> : <Moon className="h-4 w-4 ml-2" />}
              {isDark ? "מצב בהיר" : "מצב כהה"}
            </Button>

            {/* Reset */}
            <Button variant="secondary" className="w-full" onClick={resetAll}>
              אפסו הגדרות
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
