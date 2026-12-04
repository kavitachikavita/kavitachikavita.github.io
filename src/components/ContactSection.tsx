"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Share2 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { useLanguage } from "@/components/LanguageProvider";
import {
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
} from "@/components/SocialIcons";

interface SubmittedMessage {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
  deliveredViaEmail: boolean;
}

const FORMSUBMIT_ENDPOINT =
  "https://formsubmit.co/ajax/00ff60f430f2ba862e8552d4cddb1137";

export function ContactSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState<SubmittedMessage | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const f = firstName.trim();
    const l = lastName.trim();
    const em = email.trim();
    const msg = message.trim();

    if (!f || !em || !msg) {
      setErrorMsg(
        isEn
          ? "Please fill in your name, email, and message."
          : "कृपया तुमचे नाव, ईमेल आणि संदेश भरा.",
      );
      return;
    }

    setErrorMsg("");
    setSubmitting(true);

    const fullName = l ? `${f} ${l}` : f;
    let deliveredViaEmail = false;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: fullName,
          email: em,
          message: msg,
          _subject: `Kavitachi_kavita: Message from ${fullName}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      if (res.ok) {
        const data = (await res.json().catch(() => ({}))) as {
          success?: boolean | string;
        };
        deliveredViaEmail =
          data.success === true || data.success === "true";
      }
    } catch {
      deliveredViaEmail = false;
    } finally {
      clearTimeout(timeoutId);
      setSubmitting(false);
    }

    setSubmitted({
      firstName: f,
      lastName: l,
      email: em,
      message: msg,
      deliveredViaEmail,
    });
    setFirstName("");
    setLastName("");
    setEmail("");
    setMessage("");
  };

  const formattedMessage = submitted
    ? isEn
      ? `Message for ${SITE_CONFIG.englishName} (${SITE_CONFIG.poetNameEn})\nFrom: ${submitted.firstName} ${submitted.lastName}\nEmail: ${submitted.email}\n\n${submitted.message}`
      : `${SITE_CONFIG.name} (${SITE_CONFIG.poetNameMr}) साठी निरोप\nनाव: ${submitted.firstName} ${submitted.lastName}\nईमेल: ${submitted.email}\n\n${submitted.message}`
    : "";

  const mailtoHref = submitted
    ? `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
        isEn
          ? `Message from ${submitted.firstName} via Kavitachi_kavita`
          : `कविताची कविता: ${submitted.firstName} यांचा निरोप`,
      )}&body=${encodeURIComponent(formattedMessage)}`
    : `mailto:${SITE_CONFIG.contactEmail}`;

  const handleCopy = async () => {
    if (!formattedMessage) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleWhatsApp = () => {
    if (!formattedMessage) return;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(formattedMessage)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const inputClass =
    "mt-1 w-full border border-[#C9BFB2] bg-white px-3 py-2.5 text-sm font-normal text-[#27241F] focus:border-[#4A5436] focus:outline-none";

  return (
    <section id="contact" className="bg-white scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left column: Photo-free Marathi Literary Stationery & Direct Channels Card */}
          <div className="lg:col-span-5">
            <div className="literary-paper-texture border border-[#27241F]/15 p-8 sm:p-10">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#4A5436] uppercase">
                {isEn ? "DIRECT CHANNELS" : "॥ संवाद व संपर्क ॥"}
              </p>

              <p className="mt-4 font-serif text-2xl font-normal leading-[1.6] text-[#27241F]">
                {isEn ? SITE_CONFIG.englishTagline : SITE_CONFIG.tagline}
              </p>

              <p className="mt-3 text-sm font-light leading-[1.85] text-[#575047]">
                {isEn
                  ? "Follow Kavita's latest Marathi poems and reels across her official social channels, or send a note directly to her email using the form."
                  : "कविताच्या नवीन मराठी कविता, रील्स आणि व्हिडिओ पाहण्यासाठी खालील अधिकृत माध्यमांवर नक्की जोडून घ्या किंवा थेट ईमेलवर निरोप पाठवा."}
              </p>

              <div className="mt-8 space-y-3 border-t border-[#27241F]/15 pt-6 text-sm">
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="group flex items-center justify-between py-1.5 text-[#27241F] transition-colors hover:text-[#4A5436]"
                >
                  <span className="inline-flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#4A5436]" />
                    <span>{SITE_CONFIG.contactEmail}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#82796E] transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href={SITE_CONFIG.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-1.5 text-[#27241F] transition-colors hover:text-[#4A5436]"
                >
                  <span className="inline-flex items-center gap-3">
                    <InstagramIcon className="h-4 w-4 text-[#4A5436]" />
                    <span>Instagram · @kavitachi_kavita</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#82796E] transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href={SITE_CONFIG.social.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-1.5 text-[#27241F] transition-colors hover:text-[#4A5436]"
                >
                  <span className="inline-flex items-center gap-3">
                    <YouTubeIcon className="h-4 w-4 text-[#4A5436]" />
                    <span>YouTube · @kavitachi_kavita</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#82796E] transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href={SITE_CONFIG.social.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-1.5 text-[#27241F] transition-colors hover:text-[#4A5436]"
                >
                  <span className="inline-flex items-center gap-3">
                    <FacebookIcon className="h-4 w-4 text-[#4A5436]" />
                    <span>
                      Facebook ·{" "}
                      {isEn ? "Kavitachi Kavita" : SITE_CONFIG.social.facebook.handle}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#82796E] transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Centered heading + clean stacked borderless form */}
          <div className="lg:col-span-7 lg:px-4">
            <h2 className="text-center font-serif text-3xl font-normal leading-[1.35] text-[#27241F] sm:text-4xl">
              {isEn ? (
                <>
                  Let&apos;s connect!
                  <br />
                  Contact me to share a thought
                  <br />
                  or poem request.
                </>
              ) : (
                <>
                  चला संवाद साधूया!
                  <br />
                  तुमचा अभिप्राय किंवा कवितेचा
                  <br />
                  विषय नक्की कळवा.
                </>
              )}
            </h2>

            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-9 max-w-md space-y-4"
            >
              <div>
                <label
                  htmlFor="contact-first-name"
                  className="block text-xs font-light text-[#575047]"
                >
                  {isEn ? "First Name *" : "पहिले नाव *"}
                </label>
                <input
                  id="contact-first-name"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-last-name"
                  className="block text-xs font-light text-[#575047]"
                >
                  {isEn ? "Last Name *" : "आडनाव *"}
                </label>
                <input
                  id="contact-last-name"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-light text-[#575047]"
                >
                  {isEn ? "Email *" : "ईमेल *"}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-light text-[#575047]"
                >
                  {isEn ? "Message *" : "संदेश *"}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errorMsg) setErrorMsg("");
                  }}
                  className={`${inputClass} resize-y`}
                />
              </div>

              {errorMsg && (
                <p className="text-xs font-medium text-[#8E2F3A]">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 w-full bg-[#4A5436] py-3 text-sm font-normal tracking-wide text-white transition-colors hover:bg-[#374027] disabled:opacity-60"
              >
                {submitting
                  ? isEn
                    ? "Sending..."
                    : "पाठवत आहे..."
                  : isEn
                    ? "Submit"
                    : "पाठवा"}
              </button>
            </form>

            {submitted && (
              <div className="mx-auto mt-5 max-w-md border border-[#27241F]/20 bg-[#F7EFE5] p-4">
                <p className="font-serif text-sm font-medium text-[#27241F]">
                  {submitted.deliveredViaEmail
                    ? isEn
                      ? `Thank you, ${submitted.firstName}! Your message has been sent to ${SITE_CONFIG.contactEmail}.`
                      : `धन्यवाद, ${submitted.firstName}! तुमचा निरोप ${SITE_CONFIG.contactEmail} वर पाठवला गेला आहे.`
                    : isEn
                      ? `Thank you, ${submitted.firstName}! Could not send automatically right now—use the direct options below:`
                      : `धन्यवाद, ${submitted.firstName}! निरोप थेट पाठवण्यासाठी खालील पर्याय वापरा:`}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 border border-[#27241F] bg-white px-3 py-1.5 text-xs text-[#27241F] transition-colors hover:bg-[#27241F] hover:text-white"
                  >
                    <Mail className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{isEn ? "Open Email App" : "ईमेल अ‍ॅप उघडा"}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="inline-flex items-center gap-1.5 border border-[#27241F]/30 bg-white px-3 py-1.5 text-xs text-[#27241F] transition-colors hover:border-[#27241F]"
                  >
                    <Share2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{isEn ? "WhatsApp" : "WhatsApp"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 border border-[#27241F]/30 bg-white px-3 py-1.5 text-xs text-[#27241F] transition-colors hover:border-[#27241F]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#8E2F3A]" />
                        <span className="text-[#8E2F3A]">
                          {isEn ? "Copied" : "कॉपी झाले"}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{isEn ? "Copy" : "कॉपी"}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
