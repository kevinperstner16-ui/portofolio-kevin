import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { profile } from "../data/profile";
import { useLang, useToast } from "../lib/prefs";
import { Reveal } from "../components/Reveal";
import { Magnetic } from "../components/Magnetic";
import { Rich } from "../components/Rich";
import { Scramble } from "../components/SectionHeading";
import { ArrowIcon, CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon } from "../components/Icons";
import { cn, EASE, wait } from "../lib/utils";

/*
  Le site est statique (GitHub Pages) : l'envoi passe par FormSubmit,
  qui transmet le message vers la boîte Gmail. La première fois, FormSubmit
  envoie un email de confirmation qu'il faut valider.
*/
const ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`;
const TOPICS = ["Stage", "Alternance", "Autre"] as const;
type Status = "idle" | "sending" | "sent";
type Values = { nom: string; email: string; entreprise: string; sujet: (typeof TOPICS)[number]; message: string };

export function Contact({ reduce }: { reduce: boolean }) {
  const { d, t } = useLang();
  const { showToast } = useToast();
  const c = d.contact;
  const [v, setV] = useState<Values>({ nom: "", email: "", entreprise: "", sujet: "Stage", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [log, setLog] = useState<{ text: string; cls: string }[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const honey = useRef<HTMLInputElement>(null);

  // Quand le CTF est résolu dans le terminal, le formulaire se pré-remplit avec le flag
  useEffect(() => {
    const onSolved = (e: Event) => {
      const flag = (e as CustomEvent<string>).detail;
      setV((o) => ({ ...o, sujet: "Autre", message: `${c.ctfMessage} ${flag}\n\n` }));
    };
    addEventListener("kp:ctf-solved", onSolved);
    return () => removeEventListener("kp:ctf-solved", onSolved);
  }, [c.ctfMessage]);

  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    setV((o) => ({ ...o, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  // Liens Gmail / Outlook pré-remplis avec ce qui est déjà tapé
  const subject = `Portfolio · ${v.sujet}${v.entreprise ? " · " + v.entreprise : ""}`;
  const body = v.message || c.hello;
  const qs = (o: Record<string, string>) => new URLSearchParams(o).toString();
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&${qs({ to: profile.email, su: subject, body })}`;
  const outlook = `https://outlook.live.com/mail/0/deeplink/compose?${qs({ to: profile.email, subject, body })}`;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const er: typeof errors = {};
    if (v.nom.trim().length < 2) er.nom = c.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) er.email = c.errEmail;
    if (v.message.trim().length < 10) er.message = c.errMsg;
    setErrors(er);
    setLog([]);
    if (Object.keys(er).length) {
      document.querySelector<HTMLElement>(`#cf-${Object.keys(er)[0] === "nom" ? "name" : Object.keys(er)[0]}`)?.focus();
      return;
    }

    setStatus("sending");
    setLog([{ text: c.logPrep, cls: "t-info" }]);
    await wait(reduce ? 0 : 350);
    setLog((l) => [...l, { text: c.logConn, cls: "t-info" }]);

    // Robot détecté (champ piège rempli) : on fait semblant, sans rien envoyer
    if (honey.current?.value) {
      await wait(600);
      setLog((l) => [...l, { text: c.logOk, cls: "t-ok" }]);
      return setStatus("sent");
    }

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          nom: v.nom.trim(),
          email: v.email.trim(),
          entreprise: v.entreprise.trim() || "-",
          sujet: v.sujet,
          message: v.message.trim(),
          _replyto: v.email.trim(),
          _subject: `Portfolio · ${v.sujet} · ${v.nom.trim()}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== "true") throw new Error(String(data.message ?? res.status));
      setLog((l) => [...l, { text: c.logOk, cls: "t-ok" }]);
      setStatus("sent");
      showToast(c.toastSent);
    } catch {
      setLog((l) => [...l, { text: c.logFail, cls: "t-warn" }]);
      setStatus("idle");
    }
  };

  const reset = () => {
    setV({ nom: "", email: "", entreprise: "", sujet: "Stage", message: "" });
    setLog([]);
    setStatus("idle");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast(c.copied);
    } catch {
      showToast(profile.email);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="container-x scroll-mt-20 py-24 md:py-32">
      <Reveal className="card relative overflow-hidden p-6 sm:p-10 lg:p-14">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-accent opacity-[0.12] blur-3xl" />
        <div className="relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Colonne gauche : accroche + liens */}
          <div>
            <p className="kicker mb-3">{d.sections.contact.idx}</p>
            <h2 id="contact-title" className="text-[clamp(2rem,4.6vw,3.3rem)] font-bold leading-[1.05] tracking-tight text-strong">
              <Scramble text={d.sections.contact.title} />
              <br />
              <span className="text-accent">
                <Scramble text={d.sections.contact.titleAccent} />
              </span>
            </h2>
            <p className="mt-6 max-w-lg leading-relaxed text-muted">
              <Rich text={t(profile.contactText)} />
            </p>

            <ul className="mt-8 flex flex-wrap gap-3">
              <Social href={profile.linkedin} label="LinkedIn" icon={<LinkedInIcon />} />
              <Social href={profile.github} label="GitHub" icon={<GitHubIcon />} />
              <li>
                <Magnetic strength={0.25}>
                  <button type="button" onClick={copy} className="btn btn-ghost group gap-2.5">
                    <CopyIcon className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
                    {c.copy}
                  </button>
                </Magnetic>
              </li>
            </ul>

            <ul className="mt-8 space-y-2 font-mono text-sm">
              {profile.facts.slice(0, 2).map((f) => (
                <li key={t(f.k)}>
                  <span className="text-accent">{t(f.k)}</span> <span className="text-muted">·</span> {t(f.v)}
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne droite : formulaire */}
          <form onSubmit={submit} noValidate className="relative" aria-describedby="cf-sub">
            <h3 className="text-xl font-bold text-strong">{c.formTitle}</h3>
            <p id="cf-sub" className="mt-1 text-sm text-muted">
              {c.formSub}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field id="cf-name" label={c.name} value={v.nom} onChange={set("nom")} error={errors.nom} autoComplete="name" maxLength={100} required />
              <Field
                id="cf-email"
                label={c.email}
                type="email"
                value={v.email}
                onChange={set("email")}
                error={errors.email}
                autoComplete="email"
                maxLength={150}
                required
              />
            </div>
            <div className="mt-4">
              <Field id="cf-company" label={c.company} value={v.entreprise} onChange={set("entreprise")} autoComplete="organization" maxLength={100} />
            </div>

            <fieldset className="mt-5">
              <legend className="mb-2 font-mono text-xs uppercase tracking-wider text-muted">{c.topic}</legend>
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((s) => (
                  <label key={s} className="relative cursor-pointer">
                    <input type="radio" name="sujet" value={s} checked={v.sujet === s} onChange={set("sujet")} className="peer sr-only" />
                    <span className="relative z-10 block rounded-lg border border-line-strong px-4 py-2 text-sm transition-colors peer-checked:border-accent peer-checked:text-accent-ink peer-focus-visible:outline-2 peer-focus-visible:outline-accent">
                      {v.sujet === s && (
                        <motion.span
                          layoutId="topic-pill"
                          className="absolute inset-0 -z-10 rounded-[7px] bg-accent"
                          transition={{ type: "spring", stiffness: 450, damping: 35 }}
                        />
                      )}
                      {c.topics[s]}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-5">
              <Field id="cf-message" label={c.message} value={v.message} onChange={set("message")} error={errors.message} textarea maxLength={3000} required />
            </div>

            {/* Piège à robots : invisible pour les humains */}
            <input ref={honey} type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />

            <div aria-live="polite" className="mt-4 min-h-6 font-mono text-xs leading-6">
              <AnimatePresence initial={false}>
                {log.map((l, i) => (
                  <motion.div
                    key={`${i}-${l.text}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={l.cls.replace("t-info", "text-muted").replace("t-ok", "text-accent").replace("t-warn", "text-warn")}
                  >
                    {l.text}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-4">
              <SubmitButton status={status} labels={{ idle: c.send, sending: c.sending, sent: c.sent }} />
              {status === "sent" && (
                <motion.button type="button" onClick={reset} className="btn btn-ghost" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                  {c.sendAgain}
                </motion.button>
              )}
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="font-mono text-xs text-muted">{c.or}</span>
                <a className="underline-offset-4 transition-colors hover:text-accent hover:underline" href={gmail} target="_blank" rel="noreferrer">
                  Gmail
                </a>
                <a className="underline-offset-4 transition-colors hover:text-accent hover:underline" href={outlook} target="_blank" rel="noreferrer">
                  Outlook
                </a>
              </p>
            </div>
          </form>
        </div>
      </Reveal>
    </section>
  );
}

/** Lien réseau social : l'icône tourne et monte au survol. */
function Social({ href, label, icon }: { href: string; label: string; icon: ReactNode }) {
  return (
    <li>
      <Magnetic strength={0.35}>
        <a href={href} target="_blank" rel="noreferrer" className="btn btn-ghost group gap-2.5">
          <span className="transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 group-hover:rotate-[-8deg] group-hover:scale-110">
            {icon}
          </span>
          {label}
          <ArrowIcon className="h-4 w-4 -rotate-45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </Magnetic>
    </li>
  );
}

/** Champ avec label flottant : le label se réduit et monte quand le champ est rempli ou actif. */
function Field({
  id,
  label,
  error,
  textarea,
  type = "text",
  ...rest
}: {
  id: string;
  label: string;
  value: string;
  onChange: (e: { target: { value: string } }) => void;
  error?: string;
  textarea?: boolean;
  type?: string;
  autoComplete?: string;
  maxLength?: number;
  required?: boolean;
}) {
  const cls = cn(
    "peer block w-full rounded-xl border bg-bg/60 px-4 pb-2.5 pt-6 text-[15px] text-text outline-none focus-visible:outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-transparent focus:border-accent focus:shadow-[0_0_0_4px_var(--accent-soft)]",
    error ? "border-warn" : "border-line-strong",
    textarea && "min-h-36 resize-y",
  );
  const common = { id, placeholder: " ", "aria-invalid": !!error, "aria-describedby": error ? `${id}-err` : undefined, className: cls, ...rest };
  return (
    <motion.div className="relative" animate={error ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }} transition={{ duration: 0.4 }}>
      {textarea ? <textarea rows={5} {...common} /> : <input type={type} {...common} />}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-1.5 origin-left font-mono text-[11px] uppercase tracking-wider text-muted transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:font-sans peer-placeholder-shown:text-[15px] peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-1.5 peer-focus:font-mono peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-accent"
      >
        {label}
        {rest.required && <span aria-hidden> *</span>}
      </label>
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-xs text-warn">
          {error}
        </p>
      )}
    </motion.div>
  );
}

/** Bouton d'envoi : Envoyer → (spinner) Envoi… → (coche) Envoyé. */
function SubmitButton({ status, labels }: { status: Status; labels: Record<Status, string> }) {
  return (
    <Magnetic strength={0.2}>
      <motion.button
        type="submit"
        disabled={status !== "idle"}
        whileTap={{ scale: 0.96 }}
        className="btn btn-primary min-w-40 overflow-hidden disabled:cursor-default"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={status}
            className="flex items-center gap-2"
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {status === "sending" ? (
              <motion.span
                aria-hidden
                className="h-4 w-4 rounded-full border-2 border-current border-t-transparent"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
              />
            ) : status === "sent" ? (
              <CheckIcon className="h-4 w-4" />
            ) : (
              <MailIcon className="h-4 w-4" />
            )}
            {labels[status]}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </Magnetic>
  );
}
