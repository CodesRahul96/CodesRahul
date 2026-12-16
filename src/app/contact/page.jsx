"use client";

import React, { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { sendEmail } from "../../actions/sendEmail";
import { CV_LOCAL_PATH, CV_FILENAME } from "../../constants";

function ContactContent() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "Full-Stack Web Platforms";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: initialService,
    timeline: "Flexible / Discuss",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const svc = searchParams.get("service");
    if (svc) {
      setFormData((prev) => ({ ...prev, subject: svc }));
    }
  }, [searchParams]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("codesrahul96@gmail.com");
    setCopiedEmail(true);
    toast.success("Email copied to clipboard");
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const buildInquiryText = () => {
    const lines = [
      `Hi Rahul, I'd like to discuss a project/inquiry.`,
      ``,
      `Name: ${formData.name.trim()}`,
      formData.email.trim() ? `Email: ${formData.email.trim()}` : null,
      formData.phone.trim() ? `Phone/WhatsApp: ${formData.phone.trim()}` : null,
      `Topic: ${formData.subject}`,
      `Timeline: ${formData.timeline}`,
      ``,
      `Details:`,
      formData.message.trim(),
    ].filter((line) => line !== null);
    return lines.join("\n");
  };

  const handleWhatsAppSend = () => {
    if (!formData.name.trim() || !formData.message.trim()) {
      toast.error("Please enter your name and project details before sending on WhatsApp.");
      return;
    }
    const text = encodeURIComponent(buildInquiryText());
    window.open(`https://wa.me/918805159425?text=${text}`, "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp with your project inquiry.");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in name, email, and message.");
      return;
    }

    setIsSubmitting(true);
    const payload = new FormData(e.currentTarget);
    if (formData.timeline) {
      payload.set(
        "message",
        `Timeline: ${formData.timeline}\n\n${formData.message.trim()}`
      );
    }
    const result = await sendEmail(payload);
    setIsSubmitting(false);

    if (result?.error) {
      toast.error(result.error, {
        action: {
          label: "Open Email App",
          onClick: () => {
            const subject = encodeURIComponent(`[CodesRahul] ${formData.subject} — ${formData.name}`);
            const body = encodeURIComponent(buildInquiryText());
            window.location.href = `mailto:codesrahul96@gmail.com?subject=${subject}&body=${body}`;
          },
        },
      });
    } else {
      toast.success("Inquiry sent via email. I will reply shortly.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "Full-Stack Web Platforms",
        timeline: "Flexible / Discuss",
        message: "",
      });
    }
  };

  const directChannels = [
    {
      label: "Email",
      value: "codesrahul96@gmail.com",
      href: "mailto:codesrahul96@gmail.com",
    },
    {
      label: "WhatsApp",
      value: "+91 88051 59425",
      href: "https://wa.me/918805159425",
      external: true,
    },
    {
      label: "GitHub",
      value: "github.com/codesrahul96",
      href: "https://github.com/codesrahul96",
      external: true,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/codesrahul",
      href: "https://linkedin.com/in/codesrahul",
      external: true,
    },
    {
      label: "Location",
      value: "Pune, Maharashtra, India",
    },
  ];

  return (
    <div className="w-full">
      <section className="border-b border-edge">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
          <p className="text-sm text-mist">Contact</p>
          <h1 className="mt-4 font-serif text-[clamp(2.6rem,6vw,4.5rem)] font-semibold leading-[1.08] text-chalk">
            Start a conversation.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-mist md:text-lg">
            Reach out for full-time engineering roles, freelance web or Android builds, or technical SEO audits.
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left: Direct Channels */}
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-semibold text-chalk">
              Direct channels
            </h2>

            <dl className="divide-y divide-edge border-y border-edge">
              {directChannels.map((ch) => (
                <div
                  key={ch.label}
                  className="flex items-center justify-between gap-4 py-4 text-sm"
                >
                  <dt className="text-mist">{ch.label}</dt>
                  <dd className="text-right text-chalk">
                    {ch.href ? (
                      <a
                        href={ch.href}
                        target={ch.external ? "_blank" : undefined}
                        rel={ch.external ? "noopener noreferrer" : undefined}
                        className="underline underline-offset-4 transition-colors hover:text-acidText"
                      >
                        {ch.value}
                      </a>
                    ) : (
                      <span>{ch.value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-10 items-center rounded-full border border-edge px-4 text-sm text-chalk transition-colors hover:border-chalk/40"
              >
                {copiedEmail ? "Email copied" : "Copy email address"}
              </button>
              <a
                href={CV_LOCAL_PATH}
                download={CV_FILENAME}
                className="inline-flex h-10 items-center rounded-full border border-edge px-4 text-sm text-chalk transition-colors hover:border-chalk/40"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Right: Project Enquiry Form */}
          <div className="border border-edge bg-panel p-6 md:p-8">
            <h2 className="font-serif text-2xl font-semibold text-chalk">
              Project enquiry
            </h2>
            <p className="mt-2 text-sm text-mist">
              Share your timeline, goals, or role details. Messages are delivered directly to my inbox.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Honeypot */}
              <input
                type="text"
                name="_gotcha"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm text-chalk">
                    Name <span className="text-mist">(required)</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="h-11 w-full rounded-sm border border-edge bg-night px-3 text-sm text-chalk placeholder:text-mist/50 focus:border-acid focus:outline-none focus-visible:ring-2 focus-visible:ring-acid/40"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm text-chalk">
                    Email <span className="text-mist">(required)</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="h-11 w-full rounded-sm border border-edge bg-night px-3 text-sm text-chalk placeholder:text-mist/50 focus:border-acid focus:outline-none focus-visible:ring-2 focus-visible:ring-acid/40"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-subject" className="mb-1.5 block text-sm text-chalk">
                    What is this about
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="h-11 w-full rounded-sm border border-edge bg-night px-3 text-sm text-chalk focus:border-acid focus:outline-none focus-visible:ring-2 focus-visible:ring-acid/40"
                  >
                    <option value="Full-Stack Web Platforms">Full-Stack Web Platforms</option>
                    <option value="Native Android Development">Native Android Development</option>
                    <option value="Digital Marketing & SEO/AEO">Digital Marketing &amp; SEO/AEO</option>
                    <option value="DevOps & CI/CD Automation">DevOps &amp; CI/CD Automation</option>
                    <option value="Technical Writing / Collaboration">Technical Writing / Collaboration</option>
                    <option value="Full-Time Engineering Role">Full-Time Engineering Role</option>
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-sm text-chalk">
                    Phone / WhatsApp <span className="text-mist">(optional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="h-11 w-full rounded-sm border border-edge bg-night px-3 text-sm text-chalk placeholder:text-mist/50 focus:border-acid focus:outline-none focus-visible:ring-2 focus-visible:ring-acid/40"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-timeline" className="mb-1.5 block text-sm text-chalk">
                  Timeline <span className="text-mist">(optional)</span>
                </label>
                <select
                  id="contact-timeline"
                  name="timeline"
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className="h-11 w-full rounded-sm border border-edge bg-night px-3 text-sm text-chalk focus:border-acid focus:outline-none focus-visible:ring-2 focus-visible:ring-acid/40"
                >
                  <option value="Flexible / Discuss">Flexible / Let&apos;s discuss</option>
                  <option value="Urgent (< 2 weeks)">Urgent (&lt; 2 weeks)</option>
                  <option value="2–4 weeks">2–4 weeks</option>
                  <option value="1–3 months">1–3 months</option>
                  <option value="Full-Time Role (Immediate)">Full-Time Role (Immediate)</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm text-chalk">
                  Message <span className="text-mist">(required)</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project, scope, timeline, or role..."
                  className="w-full rounded-sm border border-edge bg-night p-3 text-sm text-chalk placeholder:text-mist/50 focus:border-acid focus:outline-none focus-visible:ring-2 focus-visible:ring-acid/40"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-acid px-7 text-sm font-medium text-[#08080A] transition-colors hover:bg-acid/90 disabled:opacity-50"
                >
                  <FaEnvelope className="text-[13px]" />
                  <span>{isSubmitting ? "Sending..." : "Send via Email"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-[#08080A] transition-colors hover:bg-[#20BD5A] active:scale-[0.98]"
                >
                  <FaWhatsapp className="text-[16px]" />
                  <span>Send via WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function Contact() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-5 py-20 text-sm text-mist md:px-10">
          Loading contact form...
        </div>
      }
    >
      <ContactContent />
    </Suspense>
  );
}
