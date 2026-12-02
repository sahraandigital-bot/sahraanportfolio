import { useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Reveal } from './Reveal';
import { WordReveal } from './WordReveal';
import { Button } from './Button';
import { Magnetic } from './Magnetic';
import { InstagramIcon, WhatsAppIcon } from './icons';
import { SITE } from '../site';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact form with full client-side validation. NO fake success state:
 * submission hands off to the visitor's email application with a pre-filled
 * message addressed to Sahraan Ahlam (a real working mechanism without a
 * backend). The prominent mailto / WhatsApp / Instagram links work regardless.
 */
export function ContactForm() {
  const [values, setValues] = useState<FormValues>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<null | 'ready'>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  const validate = (v: FormValues): FormErrors => {
    const e: FormErrors = {};
    if (v.name.trim().length < 2) e.name = 'Please enter your name.';
    if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
    if (v.message.trim().length < 10) e.message = 'Please add a short message (at least 10 characters).';
    return e;
  };

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setStatus(null);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    const firstInvalid = (Object.keys(errs)[0] as keyof FormValues | undefined) ?? null;
    if (firstInvalid) {
      document.getElementById(`field-${firstInvalid}`)?.focus();
      return;
    }
    const subject = values.subject.trim() || `Project inquiry from ${values.name.trim()}`;
    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      '',
      values.message.trim(),
    ].join('\n');
    const href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setStatus('ready');
  };

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      {/* Honeypot to discourage naive bots (not a security boundary) */}
      <div className="honeypot" aria-hidden="true">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="field-name">Name</label>
          <input
            id="field-name"
            name="name"
            type="text"
            ref={nameRef}
            value={values.name}
            onChange={onChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'err-name' : undefined}
            autoComplete="name"
            required
          />
          {errors.name && (
            <span className="field__error" id="err-name" role="alert">
              {errors.name}
            </span>
          )}
        </div>
        <div className="field">
          <label htmlFor="field-email">Email</label>
          <input
            id="field-email"
            name="email"
            type="email"
            value={values.email}
            onChange={onChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'err-email' : undefined}
            autoComplete="email"
            required
          />
          {errors.email && (
            <span className="field__error" id="err-email" role="alert">
              {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className="field">
        <label htmlFor="field-subject">
          Subject <span className="field__optional">(optional)</span>
        </label>
        <input
          id="field-subject"
          name="subject"
          type="text"
          value={values.subject}
          onChange={onChange}
          autoComplete="off"
        />
      </div>

      <div className="field">
        <label htmlFor="field-message">Message</label>
        <textarea
          id="field-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={onChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'err-message' : undefined}
          required
        />
        {errors.message && (
          <span className="field__error" id="err-message" role="alert">
            {errors.message}
          </span>
        )}
      </div>

      <Button type="submit" variant="primary" className="contact-form__submit" magnetic>
        Send via Email App
        <ArrowUpRight size={16} aria-hidden="true" />
      </Button>

      <p className="contact-form__note" aria-live="polite">
        {status === 'ready'
          ? 'Your email app should open with a ready-to-send message. If nothing opens, email sahraan.digital@gmail.com directly.'
          : `This opens your email app to send a message to ${SITE.email}. Prefer instant? Use WhatsApp below.`}
      </p>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact__bg" aria-hidden="true">
        <span className="contact__glow" />
      </div>
      <div className="container contact__grid">
        <div className="contact__intro">
          <Reveal>
            <p className="section-eyebrow">CONTACT</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="contact-title" className="section-title contact__title">
              <WordReveal text="Let's Build Something That Matters." />
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="section-lede contact__lede">
              Have a business, project, or idea in mind? Let's talk about how we can bring it to
              life.
            </p>
          </Reveal>

          <div className="contact__actions">
            <Magnetic strength={0.28}>
              <Button href={`mailto:${SITE.email}`} variant="primary" magnetic={false}>
                <Mail size={17} aria-hidden="true" /> Contact Me
              </Button>
            </Magnetic>
            <Magnetic strength={0.28}>
              <Button href={SITE.whatsappUrl} variant="secondary" magnetic={false} external>
                <WhatsAppIcon size={17} /> WhatsApp Me
              </Button>
            </Magnetic>
            <Magnetic strength={0.28}>
              <Button href={SITE.instagramUrl} variant="ghost" magnetic={false} external>
                <InstagramIcon size={17} /> Follow on Instagram
              </Button>
            </Magnetic>
          </div>

          <ul className="contact__details">
            <li>
              <Mail size={18} aria-hidden="true" />
              <span>
                <span className="contact__label">Email</span>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </span>
            </li>
            <li>
              <Phone size={18} aria-hidden="true" />
              <span>
                <span className="contact__label">Phone</span>
                <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
              </span>
            </li>
            <li>
              <MessageCircle size={18} aria-hidden="true" />
              <span>
                <span className="contact__label">WhatsApp</span>
                <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  {SITE.phoneDisplay}
                </a>
              </span>
            </li>
            <li>
              <InstagramIcon size={18} />
              <span>
                <span className="contact__label">Instagram</span>
                <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
                  {SITE.instagramHandle}
                </a>
              </span>
            </li>
            <li>
              <MapPin size={18} aria-hidden="true" />
              <span>
                <span className="contact__label">Location</span>
                <span>{SITE.location.fullDisplay}</span>
              </span>
            </li>
          </ul>
        </div>

        <Reveal variant="right" delay={140} className="contact__form-wrap">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
