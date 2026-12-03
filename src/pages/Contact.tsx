import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { resolvedContact } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from '../components/SocialLinks';
import { useReveal } from '../hooks/useReveal';

type ContactOption = {
  label: string;
  detail: string;
  href: string;
  icon: React.ReactNode;
  external: boolean;
};

const { emailAddress, githubUrl, linkedinUrl } = resolvedContact;

const contactOptions: ContactOption[] = [
  {
    label: 'Email',
    detail: emailAddress,
    href: `mailto:${emailAddress}`,
    icon: <Mail aria-hidden="true" />,
    external: false,
  },
  {
    label: 'LinkedIn',
    detail: 'linkedin/sakthi-sundarv',
    href: linkedinUrl,
    icon: <LinkedinIcon />,
    external: true,
  },
  {
    label: 'GitHub',
    detail: 'github.com/SAKTHISUNDARV',
    href: githubUrl,
    icon: <GithubIcon />,
    external: true,
  },
];

export const Contact: React.FC = () => {
  const [emailCopied, setEmailCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);
  const introReveal = useReveal<HTMLDivElement>({ threshold: 0.08 });
  const optionsReveal = useReveal<HTMLDivElement>({ threshold: 0.08 });
  const availabilityReveal = useReveal<HTMLDivElement>({ threshold: 0.08 });

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard) {
        throw new Error('Clipboard access is unavailable');
      }
      await navigator.clipboard.writeText(emailAddress);
      setEmailCopied(true);
      setCopyError(null);
    } catch (error: unknown) {
      setEmailCopied(false);
      setCopyError(error instanceof Error ? error.message : 'Please try again.');
    }
  };

  return (
    <section id="contact" aria-label="Contact" className="contact-section">
      <div className="contact-background" aria-hidden="true" />
      <div ref={introReveal.ref} className="contact-layout">
        <p className={`contact-eyebrow reveal-up ${introReveal.isVisible ? 'is-visible' : ''}`}>
          GET IN TOUCH
        </p>
        <div className="contact-copy">
          <div className="contact-intro">
            <div className="contact-heading">
              <h1 className="contact-title">
                <span
                  style={{ '--reveal-delay': '70ms' } as React.CSSProperties}
                  className={`reveal-up ${introReveal.isVisible ? 'is-visible' : ''}`}
                >
                  Let's
                </span>
                <span
                  style={{ '--reveal-delay': '145ms' } as React.CSSProperties}
                  className={`contact-title__accent reveal-up ${introReveal.isVisible ? 'is-visible' : ''}`}
                >
                  Connect
                </span>
              </h1>
              <p
                style={{ '--reveal-delay': '210ms' } as React.CSSProperties}
                className={`contact-subtitle reveal-up ${introReveal.isVisible ? 'is-visible' : ''}`}
              >
                Have an opportunity, an idea, or a project in mind? Let's start a conversation.
              </p>
            </div>
            <aside
              style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
              className={`contact-quote-card reveal-up ${introReveal.isVisible ? 'is-visible' : ''}`}
              aria-label="Availability"
            >
              <span className="contact-quote-card__status">
                <span className="contact-quote-card__dot" aria-hidden="true" />
                Available
              </span>
              <h2>Open to Opportunities</h2>
              <p>Software Development Roles, Internships &amp; Collaborations</p>
            </aside>
          </div>

          <div ref={optionsReveal.ref} className="contact-options" aria-label="Contact options">
            {contactOptions.map(({ label, detail, href, icon, external }, index) => {
              const content = (
                <>
                  <span className="contact-option__icon">{icon}</span>
                  <span className="contact-option__copy">
                    <span className="contact-option__label">{label}</span>
                    <span className="contact-option__detail">{detail}</span>
                  </span>
                  <span className="contact-option__arrow">
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                </>
              );

              return (
                <div
                  key={label}
                  className={`contact-option-wrap reveal-up ${optionsReveal.isVisible ? 'is-visible' : ''}`}
                  style={{ '--reveal-delay': `${index * 85}ms` } as React.CSSProperties}
                >
                  <a
                    className={`contact-option${label === 'Email' ? ' contact-option--with-copy' : ''}`}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    aria-label={external ? `${label}: ${detail} (opens in a new tab)` : `Email ${detail}`}
                  >
                    {content}
                  </a>
                  {label === 'Email' && (
                    <button
                      className="contact-copy-button"
                      type="button"
                      onClick={copyEmail}
                      aria-label={emailCopied ? 'Email copied' : 'Copy email address'}
                      title={emailCopied ? 'Copied' : 'Copy email'}
                    >
                      {emailCopied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
          <p className="contact-copy-feedback" role="status" aria-live="polite">
            {emailCopied ? 'Email address copied.' : copyError ? `Unable to copy email address. ${copyError}` : ''}
          </p>

          <div
            ref={availabilityReveal.ref}
            className={`contact-availability reveal-up ${availabilityReveal.isVisible ? 'is-visible' : ''}`}
          >
            <span className="contact-availability__dot" aria-hidden="true" />
            <span>Open to Opportunities</span>
            <span
              style={{ '--reveal-delay': '140ms' } as React.CSSProperties}
              className={`contact-availability__line reveal-line-x ${
                availabilityReveal.isVisible ? 'is-visible' : ''
              }`}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
