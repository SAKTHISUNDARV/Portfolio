import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { resolvedContact } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from '../components/SocialLinks';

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
      <div className="contact-layout">
        <p className="contact-eyebrow anim-fade-up">GET IN TOUCH</p>
        <div className="contact-copy">
          <div className="contact-intro">
            <div className="contact-heading anim-fade-up">
              <h1 className="contact-title">
                <span>Let's</span>
                <span className="contact-title__accent">Connect</span>
              </h1>
              <p className="contact-subtitle">
                Have an opportunity, an idea, or a project in mind? Let's start a conversation.
              </p>
            </div>
            <aside className="contact-quote-card anim-fade-up-d1" aria-label="Availability">
              <span className="contact-quote-card__status">
                <span className="contact-quote-card__dot" aria-hidden="true" />
                Available
              </span>
              <h2>Open to Opportunities</h2>
              <p>Software Development Roles, Internships &amp; Collaborations</p>
            </aside>
          </div>

          <div className="contact-options" aria-label="Contact options">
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
                  className="contact-option-wrap"
                  style={{ animationDelay: `${0.12 + index * 0.08}s` }}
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

          <div className="contact-availability">
            <span className="contact-availability__dot" aria-hidden="true" />
            <span>Open to Opportunities</span>
            <span className="contact-availability__line" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
};
