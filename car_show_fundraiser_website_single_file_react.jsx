import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  Ticket,
  ShieldCheck,
  BadgeCheck,
  HeartHandshake,
  Car,
  Mail,
  Phone,
  ExternalLink,
} from "lucide-react";

/**
 * Single-file, production-ready landing page + car registration form.
 * - Responsive
 * - Clean luxury feel
 * - Form includes basic validation
 * - Integrations: swap submit handler to your backend / Formspree / Airtable / Google Sheets
 */

const EVENT = {
  name: "Paw & Piston — Luxury Car Show & Humane Society Fundraiser",
  date: "May 1, 2026",
  time: "12:00 PM – 5:00 PM",
  cityState: "Center Valley, PA",
  venue: "2985 Center Valley Pkwy, Suite 204",
  address: "2985 Center Valley Pkwy Suite 204, Center Valley, PA 18034",
  charity: "Local Humane Society",
  rulesNote:
    "Luxury & exotic vehicles only. Limited parking. All registrations are subject to admin approval. All event profits benefit the local Humane Society.",
};

const HOSTS = [
  {
    name: "Raptor Real Estate",
    blurb:
      "Host • Local real estate & development team committed to community impact.",
    website: "https://example.com",
  },
  {
    name: "Relux",
    blurb:
      "Host • Luxury lifestyle brand curating premium events and experiences.",
    website: "https://example.com",
  },
];

const SPONSORS = [
  { name: "EZ Era", website: "https://example.com" },
  { name: "Shine Techs", website: "https://example.com" },
  { name: "Fur Ever Home Lending", website: "https://example.com" },
  { name: "(Add Sponsor)", website: "https://example.com" },
];

const FAQ = [
  {
    q: "Who can register a vehicle?",
    a: "Luxury, exotic, and premium enthusiast vehicles are welcome. All entries are reviewed to maintain the event’s luxury standard.",
  },
  {
    q: "Where do the proceeds go?",
    a: `Every dollar of event profit supports ${EVENT.charity}.`,
  },
  {
    q: "Is there an entry fee?",
    a: "Yes—there is a registration fee and optional donation add-on. Final pricing is set by the organizers and displayed during registration.",
  },
  {
    q: "Can spectators attend?",
    a: "Yes. Spectator tickets and donation details can be added here once finalized.",
  },
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function currency(n) {
  if (typeof n !== "number" || Number.isNaN(n)) return "";
  return n.toLocaleString(undefined, { style: "currency", currency: "USD" });
}

const initialForm = {
  ownerName: "",
  email: "",
  phone: "",
  vehicleYear: "",
  vehicleMake: "",
  vehicleModel: "",
  vehicleTrim: "",
  instagram: "",
  plateState: "",
  specialNotes: "",
  agreeRules: false,
  addDonation: "0",
};

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

function validatePhone(phone) {
  const digits = String(phone).replace(/\D/g, "");
  return digits.length >= 10;
}

function Field({ label, children, hint, error }) {
  return (
    <div className="space-y-1">
      <div className="flex items-end justify-between gap-3">
        <label className="text-sm font-medium text-neutral-100/90">{label}</label>
        {hint ? <span className="text-xs text-neutral-200/60">{hint}</span> : null}
      </div>
      {children}
      {error ? <p className="text-xs text-rose-300">{error}</p> : null}
    </div>
  );
}

function Input(props) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-neutral-100 placeholder:text-neutral-200/40",
        "outline-none focus:border-white/25 focus:bg-white/7",
        props.className
      )}
    />
  );
}

function Select(props) {
  return (
    <select
      {...props}
      className={cn(
        "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-neutral-100",
        "outline-none focus:border-white/25 focus:bg-white/7",
        props.className
      )}
    />
  );
}

function Textarea(props) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-neutral-100 placeholder:text-neutral-200/40",
        "outline-none focus:border-white/25 focus:bg-white/7",
        props.className
      )}
    />
  );
}

function Pill({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-100/90">
      {children}
    </span>
  );
}

function Card({ children, className }) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.8)]",
        className
      )}
    >
      {children}
    </div>
  );
}

function SectionTitle({ kicker, title, sub }) {
  return (
    <div className="space-y-3">
      <div className="text-xs tracking-[0.2em] text-neutral-200/60">{kicker}</div>
      <h2 className="text-2xl font-semibold text-neutral-100 md:text-3xl">{title}</h2>
      {sub ? <p className="max-w-2xl text-sm text-neutral-200/70 md:text-base">{sub}</p> : null}
    </div>
  );
}

function SponsorGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {SPONSORS.map((s) => (
        <a
          key={s.name}
          href={s.website}
          target="_blank"
          rel="noreferrer"
          className="group rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/7"
        >
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-neutral-100/90">{s.name}</div>
            <ExternalLink className="h-4 w-4 text-neutral-200/40 transition group-hover:text-neutral-200/70" />
          </div>
        </a>
      ))}
    </div>
  );
}

function FAQList() {
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-3">
      {FAQ.map((item, idx) => (
        <button
          key={item.q}
          onClick={() => setOpen((v) => (v === idx ? -1 : idx))}
          className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-white/20 hover:bg-white/7"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="text-sm font-medium text-neutral-100/90">{item.q}</div>
            <div className="text-neutral-200/50">{open === idx ? "–" : "+"}</div>
          </div>
          {open === idx ? <p className="mt-3 text-sm text-neutral-200/70">{item.a}</p> : null}
        </button>
      ))}
    </div>
  );
}

function RegistrationForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    message: "",
  });

  const pricing = useMemo(
    () => ({
      entry: 50,
    }),
    []
  );

  const fee = pricing.entry;
  const donation = Number(form.addDonation || 0);
  const total = fee + donation;

  function update(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  function validate() {
    const next = {};
    if (!form.ownerName.trim()) next.ownerName = "Please enter your name.";
    if (!validateEmail(form.email)) next.email = "Please enter a valid email.";
    if (!validatePhone(form.phone)) next.phone = "Please enter a valid phone number.";
    if (!String(form.vehicleYear).trim()) next.vehicleYear = "Year is required.";
    if (!form.vehicleMake.trim()) next.vehicleMake = "Make is required.";
    if (!form.vehicleModel.trim()) next.vehicleModel = "Model is required.";
    if (!form.agreeRules) next.agreeRules = "You must agree to the event rules.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setStatus({ submitting: true, submitted: false, message: "" });

    // ✅ Integration options:
    // 1) Formspree: POST to their endpoint
    // 2) Airtable: call your serverless function
    // 3) Google Sheets: Apps Script endpoint
    // 4) Stripe: create checkout session in backend
    //
    // For now, this demo simulates a successful submission.

    try {
      // ✅ GOOGLE SHEETS (Apps Script Web App)
      // Paste your Apps Script Web App URL here:
      const SHEETS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbwYHI_21_LeeI3C9q5bo5X0GTWDyxYtKKpfmfexAmb7c9WaKaqb8WE4-J-j4iTPg_L0/exec";

      await fetch(SHEETS_WEBAPP_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          fee,
          donation,
          total,
          submittedAt: new Date().toISOString(),
          status: "Pending Review",
        }),
      });

      setStatus({
        submitting: false,
        submitted: true,
        message:
          "Registration received! Your vehicle is pending admin approval (limited parking).",
      });
      setForm(initialForm);
    } catch (err) {
      setStatus({
        submitting: false,
        submitted: false,
        message:
          "Something went wrong. Please try again, or contact the organizers.",
      });
    }
  }

  return (
    <Card className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.10),transparent_45%)]" />
      <div className="relative space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-neutral-100">Register Your Car</h3>
            <p className="text-sm text-neutral-200/70">
              Luxury vehicles only • $50 per car • Limited parking • Subject to admin approval • Proceeds benefit {EVENT.charity}
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Pill>
              <Ticket className="h-4 w-4 text-neutral-200/70" />
              Estimated Total: <span className="font-semibold text-neutral-100">{currency(total)}</span>
            </Pill>
            <span className="text-xs text-neutral-200/50">*Payment collected at registration; approval required to confirm your spot</span>
          </div>
        </div>

        <form onSubmit={onSubmit} className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field label="Owner / Driver Name" error={errors.ownerName}>
            <Input
              value={form.ownerName}
              onChange={(e) => update("ownerName", e.target.value)}
              placeholder="Your name"
              autoComplete="name"
            />
          </Field>

          <Field label="Email" error={errors.email}>
            <Input
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="you@email.com"
              autoComplete="email"
            />
          </Field>

          <Field label="Phone" error={errors.phone}>
            <Input
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="(555) 555-5555"
              autoComplete="tel"
            />
          </Field>

          <Field label="Instagram (optional)" hint="@handle">
            <Input
              value={form.instagram}
              onChange={(e) => update("instagram", e.target.value)}
              placeholder="@yourhandle"
            />
          </Field>

          <div className="md:col-span-2 grid grid-cols-1 gap-5 md:grid-cols-4">
            <Field label="Year" error={errors.vehicleYear}>
              <Input
                value={form.vehicleYear}
                onChange={(e) => update("vehicleYear", e.target.value)}
                placeholder="2022"
                inputMode="numeric"
              />
            </Field>
            <Field label="Make" error={errors.vehicleMake}>
              <Input
                value={form.vehicleMake}
                onChange={(e) => update("vehicleMake", e.target.value)}
                placeholder="McLaren"
              />
            </Field>
            <Field label="Model" error={errors.vehicleModel}>
              <Input
                value={form.vehicleModel}
                onChange={(e) => update("vehicleModel", e.target.value)}
                placeholder="Artura"
              />
            </Field>
            <Field label="Trim (optional)">
              <Input
                value={form.vehicleTrim}
                onChange={(e) => update("vehicleTrim", e.target.value)}
                placeholder="Performance"
              />
            </Field>
          </div>

          <div className="md:col-span-2 grid grid-cols-1 gap-5 md:grid-cols-3">
            <Field label="Registration Fee" hint="Fixed per vehicle">
              <Input value={`$${pricing.entry}`} readOnly />
            </Field>

            <Field label="Optional Donation">
              <Select value={form.addDonation} onChange={(e) => update("addDonation", e.target.value)}>
                <option value="0">No extra donation</option>
                <option value="25">+ {currency(25)}</option>
                <option value="50">+ {currency(50)}</option>
                <option value="100">+ {currency(100)}</option>
                <option value="250">+ {currency(250)}</option>
              </Select>
            </Field>

            <Field label="Plate State (optional)">
              <Input
                value={form.plateState}
                onChange={(e) => update("plateState", e.target.value)}
                placeholder="PA"
                maxLength={2}
              />
            </Field>
          </div>

          <div className="md:col-span-2">
            <Field label="Special Notes (optional)" hint="Wrap, mods, club, accessibility, etc.">
              <Textarea
                rows={4}
                value={form.specialNotes}
                onChange={(e) => update("specialNotes", e.target.value)}
                placeholder="Anything we should know?"
              />
            </Field>
          </div>

          <div className="md:col-span-2 space-y-3">
            <label className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4"
                checked={form.agreeRules}
                onChange={(e) => update("agreeRules", e.target.checked)}
              />
              <div className="space-y-1">
                <div className="text-sm font-medium text-neutral-100/90">
                  I agree to the event rules & understand my vehicle is subject to approval.
                </div>
                <p className="text-xs text-neutral-200/60">{EVENT.rulesNote}</p>
                {errors.agreeRules ? <p className="text-xs text-rose-300">{errors.agreeRules}</p> : null}
              </div>
            </label>

            <button
              type="submit"
              disabled={status.submitting}
              className={cn(
                "w-full rounded-2xl px-5 py-3 text-sm font-semibold",
                "bg-white text-neutral-950 hover:bg-neutral-100",
                "disabled:opacity-60 disabled:cursor-not-allowed"
              )}
            >
              {status.submitting ? "Submitting…" : "Submit Registration"}
            </button>

            {status.message ? (
              <div
                className={cn(
                  "rounded-2xl border p-4 text-sm",
                  status.submitted
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-100"
                    : "border-rose-500/30 bg-rose-500/10 text-rose-100"
                )}
              >
                {status.message}
              </div>
            ) : null}
          </div>
        </form>
      </div>
    </Card>
  );
}

export default function CarShowFundraiserSite() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 opacity-70">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.12),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.10),transparent_40%),radial-gradient(circle_at_50%_90%,rgba(255,255,255,0.08),transparent_45%)]" />
      </div>

      {/* Top Bar */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <Car className="h-5 w-5 text-neutral-100/90" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold">{EVENT.name}</div>
            <div className="text-xs text-neutral-200/60">Hosted by Raptor Real Estate + Relux</div>
          </div>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a href="#register" className="text-sm text-neutral-200/70 hover:text-neutral-100">
            Register
          </a>
          <a href="#sponsors" className="text-sm text-neutral-200/70 hover:text-neutral-100">
            Sponsors
          </a>
          <a href="#faq" className="text-sm text-neutral-200/70 hover:text-neutral-100">
            FAQ
          </a>
          <a
            href="#register"
            className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-neutral-950 hover:bg-neutral-100"
          >
            Register Your Car
          </a>
        </div>
      </header>

      {/* Hero */}
      <main className="relative z-10 mx-auto max-w-6xl px-5 pb-16">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-12">
          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl font-semibold leading-tight md:text-5xl"
            >
              A luxury car show with a purpose.
            </motion.h1>

            <p className="max-w-xl text-base text-neutral-200/70 md:text-lg">
              Join us on <span className="font-semibold text-neutral-100">{EVENT.date}</span> for an elevated
              automotive showcase where every dollar of profit supports the local Humane Society.
            </p>

            <div className="flex flex-wrap gap-2">
              <Pill>
                <Calendar className="h-4 w-4 text-neutral-200/70" /> {EVENT.date} • {EVENT.time}
              </Pill>
              <Pill>
                <MapPin className="h-4 w-4 text-neutral-200/70" /> {EVENT.cityState}
              </Pill>
              <Pill>
                <HeartHandshake className="h-4 w-4 text-neutral-200/70" /> Supporting {EVENT.charity}
              </Pill>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#register"
                className="rounded-2xl bg-white px-5 py-3 text-center text-sm font-semibold text-neutral-950 hover:bg-neutral-100"
              >
                Register Your Car
              </a>
              <a
                href="#about"
                className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-center text-sm font-semibold text-neutral-100 hover:border-white/25 hover:bg-white/7"
              >
                Learn More
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 text-neutral-200/80" />
                <div className="space-y-1">
                  <div className="text-sm font-medium text-neutral-100/90">Luxury standard</div>
                  <p className="text-sm text-neutral-200/70">{EVENT.rulesNote}</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <Card className="p-0 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-neutral-100/90">Event Details</div>
                  <Pill>
                    <BadgeCheck className="h-4 w-4 text-neutral-200/70" /> Fundraiser
                  </Pill>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs text-neutral-200/60">Venue</div>
                    <div className="mt-1 text-sm font-medium text-neutral-100/90">{EVENT.venue}</div>
                    <div className="mt-1 text-sm text-neutral-200/70">{EVENT.address}</div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs text-neutral-200/60">What to expect</div>
                    <ul className="mt-2 space-y-2 text-sm text-neutral-200/70">
                      <li className="flex gap-2">
                        <span className="text-neutral-200/60">•</span> Curated luxury lineup & photo areas
                      </li>
                      <li className="flex gap-2">
                        <span className="text-neutral-200/60">•</span> Vendor row & sponsor activations
                      </li>
                      <li className="flex gap-2">
                        <span className="text-neutral-200/60">•</span> Humane Society fundraising & adoption spotlight
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 bg-white/3 px-6 py-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-neutral-200/60">Hosted by</div>
                  <div className="flex flex-wrap gap-2">
                    <Pill>Raptor Real Estate</Pill>
                    <Pill>Relux</Pill>
                  </div>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Card>
                <div className="text-sm font-semibold">Co-Sponsors</div>
                <p className="mt-1 text-sm text-neutral-200/70">
                  Want to be featured? Add your logo + link and we’ll place you here.
                </p>
                <a
                  href="#sponsors"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-neutral-100/90 hover:text-neutral-100"
                >
                  View Sponsors <ExternalLink className="h-4 w-4" />
                </a>
              </Card>
              <Card>
                <div className="text-sm font-semibold">Donations</div>
                <p className="mt-1 text-sm text-neutral-200/70">
                  Donations can be added to registration today. A dedicated donation link can be added too.
                </p>
                <a
                  href="#register"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-neutral-100/90 hover:text-neutral-100"
                >
                  Register + Donate <HeartHandshake className="h-4 w-4" />
                </a>
              </Card>
            </div>
          </motion.div>
        </div>

        {/* About */}
        <section id="about" className="mt-16 space-y-10">
          <SectionTitle
            kicker="THE MISSION"
            title="Luxury cars. Real community impact."
            sub={`This event is built to feel premium—while doing real good. After event costs, all profits support ${EVENT.charity}.`}
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {HOSTS.map((h) => (
              <Card key={h.name}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-lg font-semibold text-neutral-100">{h.name}</div>
                    <p className="mt-1 text-sm text-neutral-200/70">{h.blurb}</p>
                  </div>
                  <a
                    href={h.website}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-2xl border border-white/10 bg-white/5 p-2 hover:border-white/20 hover:bg-white/7"
                    aria-label={`Visit ${h.name} website`}
                  >
                    <ExternalLink className="h-4 w-4 text-neutral-200/70" />
                  </a>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Card>
              <div className="text-sm font-semibold">Curated lineup</div>
              <p className="mt-1 text-sm text-neutral-200/70">
                We keep the standard high—luxury, exotic, and premium enthusiast vehicles only.
              </p>
            </Card>
            <Card>
              <div className="text-sm font-semibold">Premium experience</div>
              <p className="mt-1 text-sm text-neutral-200/70">
                Clean layout, sponsor activations, photo moments, and a community-focused mission.
              </p>
            </Card>
            <Card>
              <div className="text-sm font-semibold">Transparent impact</div>
              <p className="mt-1 text-sm text-neutral-200/70">
                We’ll publish a recap showing the donation impact after the event concludes.
              </p>
            </Card>
          </div>
        </section>

        {/* Sponsors */}
        <section id="sponsors" className="mt-16 space-y-8">
          <SectionTitle
            kicker="SPONSORS"
            title="Powered by brands that support the mission"
            sub="Co-sponsors receive recognition on-site and online. Add logos, links, and tiers anytime."
          />
          <SponsorGrid />
        </section>

        {/* Register */}
        <section id="register" className="mt-16 space-y-8">
          <SectionTitle
            kicker="REGISTRATION"
            title="Register your car"
            sub="Submit details below. You’ll receive a confirmation after your vehicle is reviewed."
          />
          <RegistrationForm />
        </section>

        {/* FAQ */}
        <section id="faq" className="mt-16 space-y-8">
          <SectionTitle
            kicker="FAQ"
            title="Questions, answered"
            sub="If you don’t see your question here, reach out and we’ll get you squared away."
          />
          <FAQList />
        </section>

        {/* Contact */}
        <section id="contact" className="mt-16">
          <Card>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="space-y-2">
                <div className="text-lg font-semibold text-neutral-100">Contact the organizers</div>
                <p className="text-sm text-neutral-200/70">
                  Replace with your real email/phone. You can also add a contact form.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Pill>
                    <Mail className="h-4 w-4 text-neutral-200/70" /> info@yourdomain.com
                  </Pill>
                  <Pill>
                    <Phone className="h-4 w-4 text-neutral-200/70" /> (555) 555-5555
                  </Pill>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#register"
                  className="rounded-2xl bg-white px-5 py-3 text-center text-sm font-semibold text-neutral-950 hover:bg-neutral-100"
                >
                  Register Now
                </a>
                <a
                  href="#sponsors"
                  className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-center text-sm font-semibold text-neutral-100 hover:border-white/25 hover:bg-white/7"
                >
                  Become a Sponsor
                </a>
              </div>
            </div>
          </Card>
        </section>

        {/* Footer */}
        <footer className="mt-14 pb-10 text-xs text-neutral-200/50">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              © {new Date().getFullYear()} {EVENT.name}. Hosted by Raptor Real Estate + Relux.
            </div>
            <div className="text-neutral-200/40">
              Note: Vehicle approval, pricing, and venue details can be updated at any time.
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
