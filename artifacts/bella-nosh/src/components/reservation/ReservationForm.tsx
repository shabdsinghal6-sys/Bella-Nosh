import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Minus, Plus, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  OCCASIONS,
  TIME_SLOTS,
  buildReservationWhatsApp,
  type OccasionId,
  type ReservationPayload,
} from "./reservationUtils";

const INPUT_BASE =
  "w-full bg-white/5 border border-white/12 rounded-xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:bg-white/8 transition-all";

export function ReservationForm() {
  const [form, setForm] = useState<ReservationPayload>({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: 2,
    occasion: "",
  });

  const today = new Date().toISOString().split("T")[0];

  const set = <K extends keyof ReservationPayload>(
    key: K,
    value: ReservationPayload[K]
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildReservationWhatsApp(form);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      data-testid="reservation-form"
      className="flex flex-col gap-4"
    >
      {/* Row 1: Name + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="res-name"
            className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium"
          >
            Your Name
          </label>
          <input
            id="res-name"
            type="text"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Rahul Kumar"
            className={INPUT_BASE}
            data-testid="form-name"
            autoComplete="given-name"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="res-phone"
            className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium"
          >
            Phone Number
          </label>
          <input
            id="res-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="+91 98765 43210"
            className={INPUT_BASE}
            data-testid="form-phone"
            autoComplete="tel"
            inputMode="tel"
          />
        </div>
      </div>

      {/* Row 2: Date + Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="res-date"
            className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium"
          >
            Date
          </label>
          <input
            id="res-date"
            type="date"
            value={form.date}
            onChange={(e) => set("date", e.target.value)}
            min={today}
            className={cn(INPUT_BASE, "appearance-none")}
            data-testid="form-date"
            style={{ colorScheme: "dark" }}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="res-time"
            className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium"
          >
            Preferred Time
          </label>
          <div className="relative">
            <select
              id="res-time"
              value={form.time}
              onChange={(e) => set("time", e.target.value)}
              className={cn(INPUT_BASE, "appearance-none pr-9 cursor-pointer")}
              data-testid="form-time"
              style={{ colorScheme: "dark" }}
            >
              <option value="" disabled>Select a time</option>
              {TIME_SLOTS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Row 3: Guest count */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="res-guests"
          className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium"
        >
          Number of Guests
        </label>
        <div
          id="res-guests"
          role="group"
          aria-label="Number of guests"
          className="flex items-center gap-4 bg-white/5 border border-white/12 rounded-xl px-4 py-3"
        >
          <button
            type="button"
            onClick={() => set("guests", Math.max(1, form.guests - 1))}
            aria-label="Decrease guests"
            className="w-8 h-8 rounded-lg bg-white/8 hover:bg-white/15 flex items-center justify-center transition-colors focus:outline-none"
          >
            <Minus size={13} className="text-foreground" aria-hidden="true" />
          </button>
          <span className="flex-1 text-center text-sm font-medium text-foreground" data-testid="guest-count">
            {form.guests} {form.guests === 1 ? "guest" : "guests"}
          </span>
          <button
            type="button"
            onClick={() => set("guests", Math.min(20, form.guests + 1))}
            aria-label="Increase guests"
            className="w-8 h-8 rounded-lg bg-white/8 hover:bg-white/15 flex items-center justify-center transition-colors focus:outline-none"
          >
            <Plus size={13} className="text-foreground" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Row 4: Occasion pills */}
      <fieldset className="flex flex-col gap-2 border-0 p-0 m-0">
        <legend className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-2">
          Occasion
        </legend>
        <div className="flex flex-wrap gap-2">
          {OCCASIONS.map((occ) => (
            <button
              key={occ.id}
              type="button"
              onClick={() =>
                set("occasion", occ.id === form.occasion ? "" : (occ.id as OccasionId))
              }
              data-testid={`occasion-${occ.id}`}
              aria-pressed={form.occasion === occ.id}
              className={cn(
                "flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all focus:outline-none",
                form.occasion === occ.id
                  ? "bg-primary text-background border border-primary"
                  : "bg-white/5 text-muted-foreground border border-white/10 hover:border-primary/30 hover:text-foreground"
              )}
            >
              <span aria-hidden="true">{occ.emoji}</span>
              {occ.label}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Submit */}
      <motion.button
        type="submit"
        data-testid="reservation-submit"
        whileTap={{ scale: 0.98 }}
        className="mt-1 w-full flex items-center justify-center gap-2.5 py-4 rounded-xl text-sm font-semibold tracking-wide transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        style={{
          background: "linear-gradient(135deg, hsl(38 60% 55%) 0%, hsl(28 55% 45%) 100%)",
          color: "hsl(0 0% 7%)",
        }}
      >
        <Send size={14} aria-hidden="true" />
        Send Reservation via WhatsApp
      </motion.button>

      <p className="text-center text-[10px] text-muted-foreground/60">
        Opens WhatsApp with your details pre-filled · We confirm within 1 hour
      </p>
    </form>
  );
}
