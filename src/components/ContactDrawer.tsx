import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";
import { Mail, Phone, MapPin, ZapOff, CheckCircle2 } from "lucide-react";

interface ContactDrawerContextType {
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const ContactDrawerContext = createContext<ContactDrawerContextType | undefined>(undefined);

export function ContactDrawerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;
  const lenis = useLenis();

  const openDrawer = () => setIsOpen(true);
  
  const closeDrawer = () => {
    setIsOpen(false);
    if (pathname === "/contact") {
      if (window.history.length > 1) {
        window.history.back();
        setTimeout(() => {
          if (window.location.pathname === "/contact") {
            navigate("/");
          }
        }, 100);
      } else {
        navigate("/");
      }
    }
  };

  // Prevent background scrolling when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [isOpen, lenis]);

  return (
    <ContactDrawerContext.Provider value={{ isOpen, openDrawer, closeDrawer }}>
      {children}
    </ContactDrawerContext.Provider>
  );
}

export function useContactDrawer() {
  const context = useContext(ContactDrawerContext);
  if (!context) {
    throw new Error("useContactDrawer must be used within a ContactDrawerProvider");
  }
  return context;
}

export function ContactDrawer() {
  const { isOpen, closeDrawer } = useContactDrawer();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Bottom Sheet Drawer */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 220 }}
            className="fixed bottom-0 left-0 right-0 z-50 mx-auto flex max-h-[92dvh] w-full max-w-[1250px] flex-col overflow-y-auto overscroll-contain lg:overflow-hidden rounded-t-[26px] sm:rounded-t-[32px] lg:rounded-t-[40px] bg-white px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-6 sm:px-8 sm:pb-8 sm:pt-8 lg:px-12 lg:py-8 shadow-2xl text-ink border-t border-ink/5 no-scrollbar"
            data-lenis-prevent
          >
            {/* Close Button */}
            <button
              onClick={closeDrawer}
              aria-label="Close Contact Drawer"
              className="absolute top-3.5 right-3.5 sm:top-5 sm:right-6 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-stone text-ink hover:bg-ink hover:text-paper transition-colors z-10 text-base cursor-pointer"
            >
              ✕
            </button>

            {/* Layout Grid */}
            <div className="grid grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-10 pt-1 items-stretch">
              
              {/* Left Column: Info & Official Details */}
              <div className="contents lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:gap-5">
                <div className="order-1 lg:order-none">
                  <div className="flex flex-wrap items-center gap-2 mb-2.5 sm:mb-3 pr-12 lg:pr-0">
                    <span className="text-mono text-signal font-bold text-xs uppercase tracking-widest">— Signal / Contact</span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-signal font-bold bg-signal/10 px-2.5 py-0.5 rounded-full">
                      <ZapOff className="w-3 h-3" />
                      Zero-Grid Infrastructure
                    </span>
                  </div>

                  <h2 className="text-display text-[1.75rem] sm:text-4xl lg:text-5xl text-ink leading-[1.05] tracking-[-0.04em] font-bold">
                    LET'S BUILD
                    <br />
                    THE FUTURE OF
                    <br />
                    <span className="text-signal">LIGHT.</span>
                  </h2>
                  
                  <p className="mt-2.5 sm:mt-3 text-sm leading-relaxed text-ink/75 max-w-md font-normal">
                    Connect with our engineering desk for 360° solar lighting solutions, zero-grid infrastructure consulting, custom photometric DIALux profiles, and turnkey project execution.
                  </p>
                </div>

                <div className="order-3 lg:order-none grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                  {/* Official Headquarters */}
                  <div className="border-t border-ink/10 pt-3">
                    <div className="text-mono text-ink/40 mb-1.5 uppercase tracking-wider text-[10px] font-bold">Registered Office</div>
                    <div className="space-y-1 text-xs text-ink/80 leading-relaxed font-light">
                      <div className="font-display text-sm font-bold text-ink flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-signal shrink-0" />
                        HINDLED TECHNOLOGIES INDIA PVT. LTD.
                      </div>
                      <p className="pl-5 text-ink/70">
                        B-302, Plot No.95, Maurya Apartment<br />
                        Patparganj, New Delhi - 110092, India
                      </p>
                    </div>
                  </div>

                  {/* Direct Contact Channels */}
                  <div className="border-t border-ink/10 pt-3">
                    <div className="text-mono text-ink/40 mb-1.5 uppercase tracking-wider text-[10px] font-bold">Direct Channels</div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-signal shrink-0" />
                        <a href="mailto:hindled77@gmail.com" className="font-display text-base font-bold text-ink hover:text-signal transition-colors">
                          hindled77@gmail.com
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-signal shrink-0" />
                        <div>
                          <span className="text-[10px] text-ink/50 uppercase font-mono block">Direct</span>
                          <a href="tel:+919560621310" className="text-xs font-mono font-bold text-ink hover:text-signal transition-colors">
                            +91 9560621310
                          </a>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pt-1 border-t border-ink/10">
                        <Phone className="w-4 h-4 text-signal shrink-0" />
                        <div>
                          <span className="text-[10px] text-signal uppercase font-mono font-bold block">Technical Support</span>
                          <a href="tel:+918860410310" className="text-xs font-mono font-bold text-ink hover:text-signal transition-colors">
                            +91 8860410310
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Contact Form */}
              <div className="order-2 lg:order-none lg:col-span-7 bg-stone/40 rounded-[20px] sm:rounded-[28px] p-4 sm:p-6 lg:p-7 border border-ink/5">
                <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-bold mb-2 sm:mb-3.5 text-ink">Project Inquiry</h3>
                <ContactForm />
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      company: String(formData.get("company") || ""),
      project: String(formData.get("project") || ""),
      message: String(formData.get("message") || ""),
      access_key: "b858f00d-8435-4a64-bc44-d8b67f91b12b", // Web3Forms public access key (delivers to hindled77@gmail.com)
      subject: `New Project Inquiry — ${String(formData.get("company") || "HINDLED Website")}`,
      from_name: "HINDLED Website",
      replyto: String(formData.get("email") || ""),
    };

    try {
      // Send as FormData (a "simple" CORS request, no preflight) with a timeout.
      const body = new FormData();
      Object.entries(payload).forEach(([k, v]) => body.append(k, v));
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      let response: Response;
      try {
        response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { Accept: "application/json" },
          body,
          signal: controller.signal,
        });
      } catch {
        // Network failure / form service unreachable -> fall back to the visitor's email app
        const lines = [
          `Name: ${payload.name}`,
          `Email: ${payload.email}`,
          `Phone: ${payload.phone}`,
          `Company: ${payload.company}`,
          `Project: ${payload.project}`,
          "",
          payload.message,
        ].join("\n");
        window.location.href = `mailto:hindled77@gmail.com?subject=${encodeURIComponent(
          payload.subject
        )}&body=${encodeURIComponent(lines)}`;
        throw new Error(
          "Our form service is temporarily unreachable. We've opened your email app with your inquiry pre-filled — or email hindled77@gmail.com directly."
        );
      } finally {
        clearTimeout(timer);
      }

      const result = await response.json().catch(() => null);
      if (!response.ok || (result && result.success === false)) {
        throw new Error(result?.message || "Unable to deliver inquiry right now.");
      }

      setSent(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send inquiry right now. Please email hindled77@gmail.com directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2.5">
      {sent ? (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="rounded-[24px] bg-white p-8 text-center border border-ink/5 shadow-inner"
        >
          <div className="w-12 h-12 rounded-full bg-signal/15 text-signal flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h4 className="font-display font-semibold text-xl text-ink">Signal received</h4>
          <p className="text-sm text-ink/75 mt-2 max-w-xs mx-auto font-medium">
            Your inquiry has been dispatched to our engineering desk. We will reach out within 24 hours.
          </p>
        </motion.div>
      ) : (
        <>
          <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
            <Field label="01 / Your Name" name="name" autoComplete="name" required />
            <Field label="02 / Email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
            <Field label="03 / Phone Number" name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" required />
            <Field label="04 / Company / Organization" name="company" autoComplete="organization" required />
          </div>
          <Field label="05 / Project Application" name="project" placeholder="Solar smart pole, stadium, highway, campus, CCTV..." required />
          <Field label="06 / Project Brief & Requirements" name="message" textarea required />
          {error && (
            <p className="rounded-xl bg-red-500/10 border border-red-500/25 px-4 py-2.5 text-xs font-medium text-red-700">
              {error}{" "}
              <a href="mailto:hindled77@gmail.com" className="underline font-bold">
                hindled77@gmail.com
              </a>
            </p>
          )}
          <div className="pt-2.5">
            <button
              type="submit"
              disabled={submitting}
              className="text-mono group w-full justify-center inline-flex items-center gap-3 border border-ink bg-ink px-6 py-4 sm:py-3.5 text-xs tracking-wider text-paper hover:bg-signal hover:border-signal disabled:opacity-60 disabled:cursor-not-allowed transition-colors rounded-full cursor-pointer font-bold"
            >
              {submitting ? "Sending Signal..." : "Send Signal"}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
          </div>
        </>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  textarea,
  placeholder,
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const float = focused || value.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="border-b border-ink/10 focus-within:border-signal transition-colors relative pt-5 pb-0.5"
    >
      <label
        htmlFor={`cf-${name}`}
        className={`text-mono pointer-events-none absolute left-0 transition-all duration-300 ${
          float ? "top-0 text-[10px] text-signal font-bold" : "top-[1.6rem] text-[13px] sm:text-sm text-ink/45"
        }`}
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          id={`cf-${name}`}
          name={name}
          rows={3}
          required={required}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setValue(e.target.value)}
          className="w-full resize-none bg-transparent py-2 text-base md:text-lg text-ink outline-none"
        />
      ) : (
        <input
          id={`cf-${name}`}
          name={name}
          type={type}
          autoComplete={autoComplete}
          required={required}
          placeholder={float ? placeholder : undefined}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setValue(e.target.value)}
          className="w-full bg-transparent py-2 text-base md:text-lg text-ink outline-none"
        />
      )}
    </motion.div>
  );
}
