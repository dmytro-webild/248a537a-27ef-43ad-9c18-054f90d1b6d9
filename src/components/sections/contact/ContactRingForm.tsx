import { useState, useRef, type FormEvent, type MouseEvent } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Sparkles, 
  Send, 
  RefreshCw, 
  Lock, 
  Mail, 
  User, 
  Layers, 
  MessageSquare,
  Laptop,
  Clock,
  ArrowRight
} from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import CardShine, { CardReveal } from "@/components/kit/CardShine";
import { MotionMedia } from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Field = { 
  name: string; 
  label: string; 
  type?: "text" | "email" | "tel" | "textarea"; 
  placeholder?: string;
  required?: boolean;
};

type ImageOption = {
  id: string;
  label: string;
  src: string;
  alt: string;
  tag: string;
};

type ContactRingFormProps = {
  tag?: string;
  title?: string;
  titleDim?: string;
  fields?: Field[];
  buttonText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const ATTACHED_USER_IMAGE = "https://storage.googleapis.com/webild/users/user_3NQ06qTxBRfTH7jRcWQPpoQcsO5/uploaded-1797179931932-0cp7v6j7.jpg";

const DEFAULT_IMAGES: ImageOption[] = [
  {
    id: "mihir-portrait",
    label: "Mihir",
    src: ATTACHED_USER_IMAGE,
    alt: "Mihir — Creative Web Developer",
    tag: "Creative Web Developer"
  },
  {
    id: "dev-setup",
    label: "Dev Studio",
    src: "https://img.b2bpic.net/free-photo/teleworker-home-office-editing-documents-mockup-laptop_482257-121888.jpg",
    alt: "Mihir coding in modern high-tech developer workstation with dual screens",
    tag: "High Performance Tech Stack"
  },
  {
    id: "3d-workflow",
    label: "3D Workflows",
    src: "https://img.b2bpic.net/free-photo/hacker-working-keyboard_23-2152004066.jpg",
    alt: "Hacker working on a keyboard",
    tag: "Immersive 3D & WebGL Studio"
  }
];

const ContactRingForm = ({
  tag = "Contact",
  title = "LET'S BUILD IT",
  titleDim = "Let's create something extraordinary together.",
  fields = [
    { name: "name", label: "Name", type: "text", placeholder: "Your full name", required: true },
    { name: "email", label: "Email", type: "email", placeholder: "hello@mihir.dev", required: true },
    { name: "projectType", label: "Project Type", type: "text", placeholder: "3D site, web app, redesign", required: true },
    { name: "message", label: "Message", type: "textarea", placeholder: "Describe your futuristic project", required: true },
  ],
  buttonText = "Submit Inquiry",
  successText = "Message sent! I will get back to you shortly.",
  sendingText = "Transmitting message...",
  errorText = "Could not send. Please try again.",
  imageSrc,
  imageAlt,
  ariaLabel,
  className,
}: ContactRingFormProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const formHook = useSiteForm();
  const reduce = useReducedMotion();

  // Active interactive image state
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHoveringImage, setIsHoveringImage] = useState(false);

  // Form input validation state
  const [formValues, setFormValues] = useState<Record<string, string>>({
    name: "",
    email: "",
    projectType: "",
    message: ""
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  // Anti-spam & timing protection state
  const [mountedTime] = useState<number>(() => Date.now());
  const [spamWarning, setSpamWarning] = useState<string | null>(null);
  const [lastSubmissionHash, setLastSubmissionHash] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<Record<string, string> | null>(null);

  // Combine image options
  const imagesList: ImageOption[] = [
    {
      id: "primary",
      label: "Mihir",
      src: imageSrc || DEFAULT_IMAGES[0].src,
      alt: imageAlt || DEFAULT_IMAGES[0].alt,
      tag: "Creative Web Developer"
    },
    DEFAULT_IMAGES[1],
    DEFAULT_IMAGES[2]
  ];

  const currentImage = imagesList[activeImageIdx] || imagesList[0];

  // Parallax scroll for side graphics
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const clipPath = useTransform(scrollYProgress, (v) => `circle(${30 + 52 * clamp01(v / 0.5)}% at 50% 50%)`);
  const scale = useTransform(scrollYProgress, (v) => 1.15 - 0.15 * clamp01(v / 0.5));
  const ringScale = useTransform(scrollYProgress, (v) => 0.6 + 0.8 * clamp01(v / 0.5));
  const ringOpacity = useTransform(scrollYProgress, (v) => 1 - clamp01((v - 0.35) / 0.25));

  // Handle 3D card tilt effect on mouse move
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTilt({
      x: clamp01((y / (rect.height / 2)) * -1) * 10,
      y: clamp01(x / (rect.width / 2)) * 10
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHoveringImage(false);
  };

  // Field validation helper
  const validateField = (name: string, value: string): string => {
    const trimmed = value.trim();
    if (name === "email") {
      if (!trimmed) return "Email address is required.";
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmed)) return "Please enter a valid email address.";
    } else if (name === "name") {
      if (!trimmed) return "Full name is required.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
    } else if (name === "message") {
      if (!trimmed) return "Please enter your message details.";
      if (trimmed.length < 10) return "Message must be at least 10 characters.";
    } else if (name === "projectType") {
      if (!trimmed) return "Please specify your project type.";
    } else {
      if (!trimmed) return `${name} is required.`;
    }
    return "";
  };

  // Validate all fields
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    fields.forEach((field) => {
      const val = formValues[field.name] || "";
      const err = validateField(field.name, val);
      if (err) newErrors[field.name] = err;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (name: string, value: string) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (attemptedSubmit || touched[name]) {
      const err = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleBlur = (name: string) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const val = formValues[name] || "";
    const err = validateField(name, val);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  // Form Submission Handler with Validation & Spam Checks
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttemptedSubmit(true);
    setSpamWarning(null);

    // 1. Validation check
    const isValid = validateForm();
    if (!isValid) {
      return;
    }

    // 2. Anti-spam timing check (minimum 1.8 seconds)
    const timeElapsed = Date.now() - mountedTime;
    if (timeElapsed < 1800) {
      setSpamWarning("Automated submission detected. Please wait a moment before sending.");
      return;
    }

    // 3. Duplicate submission prevention
    const submissionHash = `${formValues.name}_${formValues.email}_${formValues.message}`;
    if (submissionHash === lastSubmissionHash) {
      setSpamWarning("You have already submitted this exact inquiry. Mihir will respond to your email shortly.");
      return;
    }

    // Capture values for success card
    setSubmittedData({ ...formValues });
    setLastSubmissionHash(submissionHash);

    // Trigger platform submit hook
    formHook.onSubmit(e);
  };

  const handleResetForm = () => {
    setFormValues({ name: "", email: "", projectType: "", message: "" });
    setTouched({});
    setErrors({});
    setAttemptedSubmit(false);
    setSpamWarning(null);
    setSubmittedData(null);
  };

  return (
    <section 
      aria-label={ariaLabel ?? title} 
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 items-stretch">
          
          {/* LEFT COLUMN: FORM & SUCCESS MESSAGE (7 Cols on desktop) */}
          <CardReveal className="kit-card relative flex flex-col justify-between overflow-hidden p-6 sm:p-8 lg:p-10 lg:col-span-7">
            <CardShine />

            <div>
              {/* Header section matching site standard */}
              <div className="flex flex-col gap-4 mb-6">
                {tag && (
                  <BlurReveal as="p" className="text-[length:var(--text-small)] text-muted-foreground">
                    {tag}
                  </BlurReveal>
                )}
                <BlurReveal as="h2" delay={0.05} className="max-w-[18ch] text-balance text-[length:var(--text-h1)]">
                  <div>{title}</div>
                  {titleDim && <div className="text-foreground/50">{titleDim}</div>}
                </BlurReveal>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {formHook.sent ? (
                /* ANIMATED SUCCESS MESSAGE CARD */
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -10 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="my-4 flex flex-col items-center text-center p-6 sm:p-8 rounded-[var(--radius-card)] border border-emerald-500/30 bg-background/60 shadow-xl backdrop-blur-md relative overflow-hidden"
                >
                  {/* Pulsing Success Badge */}
                  <div className="relative mb-5 flex size-16 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.2, 1] }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                    >
                      <CheckCircle2 className="size-8 text-emerald-400" />
                    </motion.div>
                  </div>

                  <motion.h3 
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="text-[length:var(--text-h2)] text-foreground"
                  >
                    {successText}
                  </motion.h3>

                  <motion.p 
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-2 text-[length:var(--text-body)] text-muted-foreground max-w-md leading-[1.4]"
                  >
                    Thank you, <strong className="text-foreground font-semibold">{submittedData?.name || "there"}</strong>. Your project inquiry for <strong className="text-foreground font-semibold">{submittedData?.projectType || "Web Development"}</strong> has been securely sent to <span className="text-foreground underline">mihir.07vb@gmail.com</span>.
                  </motion.p>

                  {/* Digital Receipt Summary */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className="mt-6 w-full max-w-md rounded-[var(--radius-card)] border border-border bg-background/80 p-4 text-left text-[length:var(--text-small)] text-muted-foreground"
                  >
                    <div className="flex items-center justify-between border-b border-border pb-2 mb-2 text-foreground font-medium">
                      <span className="flex items-center gap-1.5"><ShieldCheck className="size-4 text-emerald-400" /> INQUIRY RECEIPT</span>
                      <span className="text-emerald-400 text-xs">STATUS: DELIVERED</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div><span className="text-muted-foreground/60">SENDER:</span> {submittedData?.name}</div>
                      <div><span className="text-muted-foreground/60">EMAIL:</span> {submittedData?.email}</div>
                      <div><span className="text-muted-foreground/60">PROJECT:</span> {submittedData?.projectType}</div>
                      <div><span className="text-muted-foreground/60">EST. RESPONSE:</span> &lt; 24 Hours</div>
                    </div>
                  </motion.div>

                  {/* Action button */}
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    type="button"
                    onClick={handleResetForm}
                    className="btn-secondary mt-6"
                  >
                    <span className="btn-label flex items-center gap-2">
                      <RefreshCw className="size-4" />
                      <span>Send Another Inquiry</span>
                    </span>
                  </motion.button>
                </motion.div>
              ) : (
                /* INTERACTIVE FORM WITH VALIDATION & SPAM PREVENTION */
                <form 
                  onSubmit={handleSubmit} 
                  className="mt-4 flex flex-col gap-4"
                  noValidate
                >
                  {/* Honeypot field for bot protection */}
                  {formHook.honeypot}

                  {/* Form fields rendering */}
                  {fields.map((field) => {
                    const hasError = Boolean(errors[field.name]);
                    const isTouched = Boolean(touched[field.name] || attemptedSubmit);
                    const isValidField = isTouched && !hasError && Boolean(formValues[field.name]);

                    return (
                      <label key={field.name} className="flex flex-col gap-2 group">
                        <div className="flex items-center justify-between">
                          <span className="text-[length:var(--text-small)] font-medium text-foreground/90 flex items-center gap-2">
                            {field.name === "name" && <User className="size-4 text-muted-foreground" />}
                            {field.name === "email" && <Mail className="size-4 text-muted-foreground" />}
                            {field.name === "projectType" && <Layers className="size-4 text-muted-foreground" />}
                            {field.name === "message" && <MessageSquare className="size-4 text-muted-foreground" />}
                            {field.label}
                            {field.required && <span className="text-accent">*</span>}
                          </span>

                          {/* Inline field validation status badge */}
                          {isTouched && (
                            <span className="text-[length:var(--text-small)] flex items-center gap-1">
                              {hasError ? (
                                <span className="text-destructive flex items-center gap-1 text-xs">
                                  <AlertCircle className="size-3.5" /> Invalid
                                </span>
                              ) : isValidField ? (
                                <span className="text-emerald-400 flex items-center gap-1 text-xs">
                                  <CheckCircle2 className="size-3.5" /> Valid
                                </span>
                              ) : null}
                            </span>
                          )}
                        </div>

                        {field.type === "textarea" ? (
                          <textarea
                            name={field.name}
                            value={formValues[field.name] || ""}
                            onChange={(e) => handleInputChange(field.name, e.target.value)}
                            onBlur={() => handleBlur(field.name)}
                            placeholder={field.placeholder}
                            rows={3}
                            className={cn(
                              "resize-none rounded-[var(--radius-button)] border bg-background/50 px-4 py-3 text-[length:var(--text-body)] text-foreground outline-none transition-all placeholder:text-muted-foreground/60",
                              hasError 
                                ? "border-destructive/80 focus:border-destructive" 
                                : isValidField 
                                  ? "border-emerald-500/50 focus:border-emerald-400" 
                                  : "border-border focus:border-foreground/40"
                            )}
                          />
                        ) : (
                          <input
                            name={field.name}
                            type={field.type ?? "text"}
                            value={formValues[field.name] || ""}
                            onChange={(e) => handleInputChange(field.name, e.target.value)}
                            onBlur={() => handleBlur(field.name)}
                            placeholder={field.placeholder}
                            className={cn(
                              "h-[3.125rem] rounded-[var(--radius-button)] border bg-background/50 px-4 text-[length:var(--text-body)] text-foreground outline-none transition-all placeholder:text-muted-foreground/60",
                              hasError 
                                ? "border-destructive/80 focus:border-destructive" 
                                : isValidField 
                                  ? "border-emerald-500/50 focus:border-emerald-400" 
                                  : "border-border focus:border-foreground/40"
                            )}
                          />
                        )}

                        {/* Error helper text */}
                        {hasError && (
                          <p className="text-xs text-destructive mt-0.5 flex items-center gap-1">
                            <span>↳ {errors[field.name]}</span>
                          </p>
                        )}
                      </label>
                    );
                  })}

                  {/* Bot warning or server error notice */}
                  {(spamWarning || formHook.failed) && (
                    <div className="rounded-[var(--radius-card)] border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive flex items-center gap-2">
                      <AlertCircle className="size-4 shrink-0 text-destructive" />
                      <span>{spamWarning || formHook.error || errorText}</span>
                    </div>
                  )}

                  {/* Submit button */}
                  <div className="mt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                    <button 
                      type="submit" 
                      disabled={formHook.sending} 
                      aria-live="polite" 
                      className="btn-primary w-full sm:w-auto"
                    >
                      <span className="btn-label flex items-center gap-2">
                        {formHook.sending ? (
                          <>
                            <RefreshCw className="size-4 animate-spin" />
                            <span>{sendingText}</span>
                          </>
                        ) : (
                          <>
                            <Send className="size-4" />
                            <span>{buttonText}</span>
                          </>
                        )}
                      </span>
                      <div aria-hidden="true" className="btn-dot">
                        <svg viewBox="0 0 10 10">
                          <path d="M2 5h6M5.5 2.5 8 5 5.5 7.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </button>

                    {/* Anti-spam & Security Badge */}
                    <div className="flex items-center gap-2 text-muted-foreground text-[length:var(--text-small)]">
                      <Lock className="size-3.5 text-emerald-400 shrink-0" />
                      <span>256-Bit SSL Encrypted • Anti-Spam Protected</span>
                    </div>
                  </div>
                </form>
              )}
            </AnimatePresence>

            {/* Footer note */}
            <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between text-xs text-muted-foreground gap-2">
              <span className="flex items-center gap-1.5">
                <Clock className="size-3 text-muted-foreground" />
                <span>Typical Response: Within 2 Hours</span>
              </span>
              <span className="flex items-center gap-1 text-foreground">
                <span>Recipient: mihir.07vb@gmail.com</span>
              </span>
            </div>
          </CardReveal>

          {/* RIGHT COLUMN: INTERACTIVE 3D IMAGE SHOWCASE (5 Cols on desktop) */}
          <div 
            ref={containerRef} 
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {/* Interactive Image Selector Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-[length:var(--text-small)] text-muted-foreground flex items-center gap-1 shrink-0 mr-1">
                <Laptop className="size-3.5 text-muted-foreground" /> VIEW:
              </span>
              {imagesList.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={cn(
                    activeImageIdx === idx ? "btn-primary !h-8 !px-3 !text-xs" : "btn-secondary !h-8 !px-3 !text-xs"
                  )}
                >
                  <span className="btn-label flex items-center gap-1.5">
                    <span>{img.label}</span>
                    {activeImageIdx === idx && (
                      <span className="size-1.5 rounded-full bg-foreground animate-pulse" />
                    )}
                  </span>
                </button>
              ))}
            </div>

            {/* Interactive 3D Image Card with Tilt & Parallax */}
            <motion.div 
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHoveringImage(true)}
              onMouseLeave={handleMouseLeave}
              style={reduce ? undefined : {
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: isHoveringImage ? "none" : "transform 0.5s ease-out"
              }}
              className="kit-card relative aspect-[4/5] lg:aspect-auto flex-1 overflow-hidden p-0 group cursor-pointer"
            >
              <CardShine />

              {/* Animated Image Swap */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentImage.id}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 overflow-hidden"
                >
                  <motion.div 
                    style={reduce ? undefined : { clipPath }} 
                    className="absolute inset-0 overflow-hidden rounded-[var(--radius-image)]"
                  >
                    <MotionMedia
                      src={currentImage.src}
                      alt={currentImage.alt}
                      loading="lazy"
                      decoding="async"
                      style={reduce ? undefined : { scale }}
                      className="absolute inset-0 size-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              {/* Glowing background ring animation */}
              {!reduce && (
                <motion.div
                  aria-hidden="true"
                  style={{ scale: ringScale, opacity: ringOpacity }}
                  className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/20 will-change-transform"
                />
              )}

              {/* Interactive Image Overlay Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
                
                {/* Top Tag & Status */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-background/80 backdrop-blur-md border border-border px-3 py-1.5 text-[length:var(--text-small)] text-foreground shadow-lg">
                    <span className="size-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>Available for Projects</span>
                  </span>
                </div>

                {/* Bottom Info Card inside Image */}
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-[var(--radius-card)] border border-border bg-background/85 backdrop-blur-xl p-4 shadow-xl pointer-events-auto transform transition-transform duration-300 group-hover:translate-y-[-4px]"
                >
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                    <Sparkles className="size-3.5 text-foreground" />
                    <span>{currentImage.tag}</span>
                  </div>

                  <h4 className="text-[length:var(--text-body-lg)] text-foreground flex items-center justify-between">
                    <span>Mihir — Creative Web Developer</span>
                    <ArrowRight className="size-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                  </h4>

                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                    {currentImage.alt}
                  </p>

                  {/* Quick tech stack tags */}
                  <div className="mt-3 pt-2 border-t border-border flex flex-wrap gap-1.5">
                    {["Three.js", "React 19", "Tailwind v4", "WebGL"].map((tech) => (
                      <span 
                        key={tech} 
                        className="px-2 py-0.5 rounded-md bg-secondary border border-border text-[10px] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactRingForm;
