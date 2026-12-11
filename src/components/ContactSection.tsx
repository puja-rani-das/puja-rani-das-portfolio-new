import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    email: string;
    subject: string;
    message: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedPayload({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const mailtoHref = submittedPayload
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        submittedPayload.subject
      )}&body=${encodeURIComponent(
        `From: ${submittedPayload.name} (${submittedPayload.email})\n\n${submittedPayload.message}`
      )}`
    : `mailto:${PROFILE.email}`;

  return (
    <section
      id="contact"
      className="py-16 bg-light-surface-container-low dark:bg-dark-surface-container-low"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Get in Touch
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Have an opportunity, collaboration idea, or research discussion in mind? Feel free to get in touch!
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-gutter-md min-w-0 flex-1"
              >
                <Mail
                  className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Email
                  </p>
                  <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface truncate">
                    {PROFILE.email}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary font-label text-label-sm shrink-0 cursor-pointer transition-colors duration-state-change"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-gutter-md p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
              <MapPin
                className="w-5 h-5 text-light-secondary dark:text-dark-secondary shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Location
                </p>
                <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-gutter-md p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change"
            >
              <Linkedin
                className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  LinkedIn
                </p>
                <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  {PROFILE.linkedinHandle}
                </p>
              </div>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-gutter-md p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change"
            >
              <Github
                className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  GitHub
                </p>
                <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  {PROFILE.githubHandle}
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 p-gutter-lg md:p-gutter-xl rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm">
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Name
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-gutter-md py-2.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-secondary/30 dark:focus:ring-dark-secondary/30 outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Email
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-gutter-md py-2.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-secondary/30 dark:focus:ring-dark-secondary/30 outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Subject
              </span>
              <input
                type="text"
                name="subject"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Research collaboration, data analytics role, or inquiry"
                className="w-full px-gutter-md py-2.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-secondary/30 dark:focus:ring-dark-secondary/30 outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Message
              </span>
              <textarea
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="w-full px-gutter-md py-2.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-secondary/30 dark:focus:ring-dark-secondary/30 outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container dark:hover:bg-dark-primary-container dark:hover:text-dark-on-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>

              {submittedPayload && (
                <div
                  role="status"
                  className="flex flex-wrap items-center gap-gutter-sm font-body text-body-sm text-light-primary dark:text-dark-primary"
                >
                  <span>Message ready for {submittedPayload.name}.</span>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1 font-label font-semibold underline hover:opacity-80"
                  >
                    <span>Open in Email App</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
