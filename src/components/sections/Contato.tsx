import React, { useState } from 'react';
import type { TranslationSet } from '../../translations';
import type { UI } from '../../ui';
import { Icon } from '../atoms/Icons';
import { socials } from '../../data/socials';

interface ContatoProps {
  t: TranslationSet;
  u: UI;
}

const PROJECT_TYPES = [
  { id: 'saas', label: 'Plataforma Web / SaaS' },
  { id: 'landing', label: 'Landing Page' },
  { id: 'ecommerce', label: 'E-commerce & Gateway' },
  { id: 'ai', label: 'Solução com IA & Automação' },
  { id: 'mediakit', label: 'Publi & Parcerias de Marca' },
  { id: 'duvidas', label: 'Dúvidas, Conversa & Networking' },
];

export function Contato({ t, u }: ContatoProps) {
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0].id);
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('contato.lari.devcode@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !contactInfo) return;
    setIsSubmitting(true);
    const senderName = name;
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedName(senderName);
      setIsSubmitted(true);
      setName('');
      setContactInfo('');
      setMessage('');
    }, 600);
  };

  return (
    <section id="contato" className="section">
      <div className="container">
        <div className="glass contact-wrap contact-simple-wrap reveal in">
          <div className="contact-simple-info">
            <h2 className="contact-title contact-simple-title">
              {u.contact_title || 'Bora conversar ou tirar uma ideia do papel?'}
            </h2>
            <p className="contact-simple-sub">
              Projetos sob demanda, soluções com IA, parcerias ou só trocar uma ideia sobre tecnologia.
            </p>

            <div className="contact-lines" style={{ marginTop: 22 }}>
              <button
                type="button"
                className="contact-line"
                onClick={copyEmail}
                id="contact-email"
                title={u.copy}
                style={{ textAlign: 'left' }}
              >
                <span className="social">{Icon.mail}</span>
                <span>
                  <span className="label">E-mail</span>
                  contato.lari.devcode@gmail.com
                  {copied && <span className="copy-toast">{u.copied}</span>}
                </span>
              </button>

              <div className="contact-line">
                <span className="social">{Icon.pin}</span>
                <span>
                  <span className="label">{u.location || 'Localização'}</span>
                  Recife, PE · Remoto
                </span>
              </div>
            </div>

            <div className="socials contact-social-row" style={{ marginTop: 22, display: 'flex', flexDirection: 'row', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  className="social"
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            {isSubmitted ? (
              <div className="success">
                <span className="chip mint">✓ Mensagem enviada</span>
                <h3 style={{ fontSize: '1.3rem', marginTop: 10 }}>Obrigada pelo contato, {submittedName || 'amigo(a)'}!</h3>
                <p style={{ color: 'var(--muted)', marginTop: 6, lineHeight: 1.6 }}>
                  Recebi sua mensagem e retornarei o mais breve possível por e-mail.
                </p>
                <button
                  type="button"
                  className="btn btn-yudi-secondary"
                  onClick={() => setIsSubmitted(false)}
                  style={{ marginTop: 16 }}
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor="project-type-select">
                    {u.contact_type_label || 'Qual o assunto ou tipo de projeto?'}
                  </label>
                  <div className="contact-select-wrap">
                    <select
                      id="project-type-select"
                      className="input contact-select"
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                    >
                      {PROJECT_TYPES.map((pt) => (
                        <option key={pt.id} value={pt.id}>
                          {pt.label}
                        </option>
                      ))}
                    </select>
                    <span className="contact-select-chevron" aria-hidden="true">
                      {Icon.chevronDown}
                    </span>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="client-name">Nome ou empresa *</label>
                  <input
                    id="client-name"
                    className="input"
                    type="text"
                    required
                    placeholder="Seu nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="client-contact">E-mail para contato *</label>
                  <input
                    id="client-contact"
                    className="input"
                    type="email"
                    required
                    placeholder="voce@email.com"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="client-message">Mensagem</label>
                  <textarea
                    id="client-message"
                    className="input"
                    rows={3}
                    placeholder="Conte um pouco sobre sua ideia ou proposta..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-yudi-primary"
                  disabled={isSubmitting}
                  id="btn-submit-project"
                  style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}
                >
                  {isSubmitting ? 'Enviando...' : (u.contact_submit_cta || 'Enviar mensagem')}
                </button>
              </form>
            )}
          </div>
        </div>

        <footer className="footer">
          <span className="footer-brand-wrap">
            <span className="bauhaus-triad-inline" aria-hidden="true">
              <span className="triad-circle" />
              <span className="triad-square" />
              <span className="triad-triangle" />
            </span>
            © {new Date().getFullYear()} Larissa Albuquerque. {t.footer_rights}
          </span>
          <span className="mono">Recife · PE</span>
        </footer>
      </div>
    </section>
  );
}
