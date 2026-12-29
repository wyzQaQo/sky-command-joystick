"use client";

import { useState } from "react";
import GradientText from "@/components/react-bits/GradientText";
import FadeContent from "@/components/react-bits/FadeContent";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site";
import type { Messages } from "@/lib/messages";

interface RFQProps {
  messages: Messages;
  defaultProductCode?: string;
}

export default function RFQ({ messages, defaultProductCode = "" }: RFQProps) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    country: "",
    application: "",
    quantity: "",
    message: defaultProductCode ? `Model: ${defaultProductCode}\n` : "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const summaryLines = [
    `Name: ${formData.name}`,
    `Company: ${formData.company}`,
    `Email: ${formData.email}`,
    formData.phone ? `Phone/WhatsApp: ${formData.phone}` : "",
    formData.country ? `Country: ${formData.country}` : "",
    formData.application ? `Application: ${formData.application}` : "",
    formData.quantity ? `Estimated Qty: ${formData.quantity}` : "",
    `Requirements:\n${formData.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `RFQ: ${formData.company || "OEM Joystick Inquiry"}`
  )}&body=${encodeURIComponent(summaryLines)}`;

  const whatsappHref = `${WHATSAPP_URL}?text=${encodeURIComponent(
    `SkyCommand RFQ\n${summaryLines}`
  )}`;

  return (
    <section id="rfq" className="deferred-section relative py-20 sm:py-28 px-6 border-t border-sky-border/40">
      <div className="relative max-w-4xl mx-auto">
        <FadeContent blur duration={700} className="text-center mb-10">
          <GradientText
            colors={["#48CAE4", "#00A8E8", "#0077B6", "#90E0EF"]}
            animationSpeed={4}
            className="text-3xl sm:text-5xl font-bold tracking-tight mb-4"
          >
            {messages.rfq.title}
          </GradientText>
          <p className="text-sky-text-muted text-base sm:text-lg max-w-2xl mx-auto">
            {messages.rfq.subtitle}
          </p>

          {/* Direct contact strip */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
            <span className="text-sky-text-muted">{messages.rfq.directLabel}:</span>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-mono text-sky-glow hover:text-white underline underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>
            <span className="text-sky-border" aria-hidden="true">|</span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-emerald-300 hover:text-emerald-200 underline underline-offset-4"
            >
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
        </FadeContent>

        <FadeContent blur delay={0.12}>
          {submitted ? (
            <div className="text-center p-8 sm:p-10 rounded-3xl border border-sky-electric/40 bg-sky-mid/50 backdrop-blur-sm">
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-sky-electric/20 border border-sky-electric/40 flex items-center justify-center">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#48CAE4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                {messages.rfq.successTitle}
              </h3>
              <p className="text-sky-text-muted text-sm max-w-xl mx-auto mb-6">
                {messages.rfq.successBody}
              </p>

              <pre className="text-left text-xs font-mono text-sky-ice bg-sky-deep/90 border border-sky-border rounded-xl p-4 mb-6 overflow-x-auto whitespace-pre-wrap">
                {summaryLines}
              </pre>

              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sky-electric hover:bg-sky-azure text-white text-sm font-semibold transition-colors"
                >
                  {messages.rfq.sendEmailBtn}
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors"
                >
                  {messages.rfq.sendWhatsappBtn}
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-sky-border text-sky-text-muted hover:text-white text-sm transition-colors cursor-pointer"
                >
                  {messages.rfq.resetBtn}
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-sky-border bg-gradient-to-br from-sky-glass/50 to-sky-deep/90 backdrop-blur-sm p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="rfq-field">
                  <label htmlFor="rfq-name" className="rfq-label block text-sm font-medium text-sky-text-muted mb-2">
                    {messages.rfq.name}
                  </label>
                  <input
                    id="rfq-name"
                    type="text"
                    name="name"
                    required
                    minLength={2}
                    value={formData.name}
                    onChange={handleChange}
                    className="rfq-input w-full px-4 py-3 rounded-xl bg-sky-deep/85 border border-sky-border text-white placeholder-sky-text-muted/50 focus:border-sky-electric focus:outline-none focus:ring-1 focus:ring-sky-electric/50 transition-all"
                    placeholder={messages.rfq.namePlaceholder}
                  />
                </div>

                <div className="rfq-field">
                  <label htmlFor="rfq-company" className="rfq-label block text-sm font-medium text-sky-text-muted mb-2">
                    {messages.rfq.company}
                  </label>
                  <input
                    id="rfq-company"
                    type="text"
                    name="company"
                    required
                    minLength={2}
                    value={formData.company}
                    onChange={handleChange}
                    className="rfq-input w-full px-4 py-3 rounded-xl bg-sky-deep/85 border border-sky-border text-white placeholder-sky-text-muted/50 focus:border-sky-electric focus:outline-none focus:ring-1 focus:ring-sky-electric/50 transition-all"
                    placeholder={messages.rfq.companyPlaceholder}
                  />
                </div>

                <div className="rfq-field">
                  <label htmlFor="rfq-email" className="rfq-label block text-sm font-medium text-sky-text-muted mb-2">
                    {messages.rfq.email}
                  </label>
                  <input
                    id="rfq-email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="rfq-input w-full px-4 py-3 rounded-xl bg-sky-deep/85 border border-sky-border text-white placeholder-sky-text-muted/50 focus:border-sky-electric focus:outline-none focus:ring-1 focus:ring-sky-electric/50 transition-all"
                    placeholder={messages.rfq.emailPlaceholder}
                  />
                </div>

                <div className="rfq-field">
                  <label htmlFor="rfq-phone" className="rfq-label block text-sm font-medium text-sky-text-muted mb-2">
                    {messages.rfq.phone}
                  </label>
                  <input
                    id="rfq-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="rfq-input w-full px-4 py-3 rounded-xl bg-sky-deep/85 border border-sky-border text-white placeholder-sky-text-muted/50 focus:border-sky-electric focus:outline-none focus:ring-1 focus:ring-sky-electric/50 transition-all"
                    placeholder={messages.rfq.phonePlaceholder}
                  />
                </div>

                <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="rfq-field">
                    <label htmlFor="rfq-country" className="rfq-label block text-sm font-medium text-sky-text-muted mb-2">
                      {messages.rfq.country}
                    </label>
                    <input
                      id="rfq-country"
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="rfq-input w-full px-4 py-3 rounded-xl bg-sky-deep/85 border border-sky-border text-white placeholder-sky-text-muted/50 focus:border-sky-electric focus:outline-none focus:ring-1 focus:ring-sky-electric/50 transition-all"
                      placeholder={messages.rfq.countryPlaceholder}
                    />
                  </div>

                  <div className="rfq-field">
                    <label htmlFor="rfq-application" className="rfq-label block text-sm font-medium text-sky-text-muted mb-2">
                      {messages.rfq.application}
                    </label>
                    <select
                      id="rfq-application"
                      name="application"
                      value={formData.application}
                      onChange={handleChange}
                      className="rfq-input w-full px-4 py-3 rounded-xl bg-sky-deep/85 border border-sky-border text-white focus:border-sky-electric focus:outline-none focus:ring-1 focus:ring-sky-electric/50 transition-all"
                    >
                      <option value="">{messages.rfq.selectApplication}</option>
                      <option value="crane">{messages.rfq.appOptions.crane}</option>
                      <option value="rov">{messages.rfq.appOptions.rov}</option>
                      <option value="mining">{messages.rfq.appOptions.mining}</option>
                      <option value="agricultural">{messages.rfq.appOptions.agricultural}</option>
                      <option value="uav">{messages.rfq.appOptions.uav}</option>
                      <option value="forklift">{messages.rfq.appOptions.forklift}</option>
                      <option value="other">{messages.rfq.appOptions.other}</option>
                    </select>
                  </div>

                  <div className="rfq-field">
                    <label htmlFor="rfq-quantity" className="rfq-label block text-sm font-medium text-sky-text-muted mb-2">
                      {messages.rfq.quantity}
                    </label>
                    <input
                      id="rfq-quantity"
                      type="text"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      className="rfq-input w-full px-4 py-3 rounded-xl bg-sky-deep/85 border border-sky-border text-white placeholder-sky-text-muted/50 focus:border-sky-electric focus:outline-none focus:ring-1 focus:ring-sky-electric/50 transition-all"
                      placeholder={messages.rfq.quantityPlaceholder}
                    />
                  </div>
                </div>

                <div className="rfq-field sm:col-span-2">
                  <label htmlFor="rfq-message" className="rfq-label block text-sm font-medium text-sky-text-muted mb-2">
                    {messages.rfq.message}
                  </label>
                  <textarea
                    id="rfq-message"
                    name="message"
                    rows={4}
                    required
                    minLength={10}
                    value={formData.message}
                    onChange={handleChange}
                    className="rfq-input rfq-textarea w-full px-4 py-3 rounded-xl bg-sky-deep/85 border border-sky-border text-white placeholder-sky-text-muted/50 focus:border-sky-electric focus:outline-none focus:ring-1 focus:ring-sky-electric/50 transition-all"
                    placeholder={messages.rfq.messagePlaceholder}
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row items-center gap-4">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-sky-electric hover:bg-sky-azure text-white font-semibold rounded-xl transition-colors shadow-lg shadow-sky-electric/25 cursor-pointer"
                >
                  {messages.rfq.submit}
                </button>
                <p className="text-xs text-sky-text-muted">{messages.rfq.privacy}</p>
              </div>
            </form>
          )}
        </FadeContent>
      </div>
    </section>
  );
}
