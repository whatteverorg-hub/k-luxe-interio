
import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../config';

interface FormData {
  name: string;
  phone: string;
  type: string;
  location: string;
  message: string;
}

const TYPES = [
  'Modular Kitchen Design',
  'Living Room Interiors',
  'Bedroom Interiors',
  'Wardrobes & Storage',
  'False Ceiling & Lighting',
  'Complete Home Interiors',
];

export const Consultation: React.FC = () => {
  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    type: TYPES[0],
    location: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const err: Record<string, string> = {};

    if (!form.name.trim()) {
      err.name = 'Please provide your name.';
    }

    const digits = form.phone.replace(/\D/g, '');

    if (!form.phone.trim()) {
      err.phone = 'Please enter your phone number.';
    } else if (digits.length < 10 || digits.length > 13) {
      err.phone = 'Please enter a valid Indian mobile number.';
    }

    if (!form.location.trim()) {
      err.location = 'Please provide your project location.';
    }

    if (!form.message.trim()) {
      err.message = 'Please describe your requirement.';
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const message = BUSINESS.whatsAppMessage
      .replace('{name}', form.name)
      .replace('{phone}', form.phone)
      .replace('{type}', form.type)
      .replace('{location}', form.location)
      .replace('{message}', form.message);

    const url = `${BUSINESS.whatsAppHref}&text=${encodeURIComponent(message)}`;

    window.open(url, '_blank');
    setSubmitted(true);
  };

  const reset = () => {
    setSubmitted(false);
    setForm({
      name: '',
      phone: '',
      type: TYPES[0],
      location: '',
      message: '',
    });
    setErrors({});
  };

  return (
    <section
      id="consultation"
      className="py-28 bg-ivory border-b border-emerald/10"
    >
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="max-w-lg mb-12">
          <span className="text-[10px] uppercase tracking-wider text-emerald mb-3 block font-sans">
            Free Consultation
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl text-forest leading-[1.12] font-light">
            Let’s Design Your Space.
          </h2>

          <p className="text-sm sm:text-base text-charcoal/70 font-light mt-4">
            Share your requirements and we will reach out to schedule a consultation.
          </p>
        </div>

        {submitted ? (
          <div className="py-16 text-center">
            <div className="w-14 h-14 bg-emerald/10 border border-emerald/30 text-emerald rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <h3 className="font-serif text-xl text-forest mb-2">
              Enquiry Prepared
            </h3>

            <p className="text-xs text-charcoal/60 font-light max-w-md mx-auto mb-6">
              WhatsApp has opened with your message pre-filled. Please press
              <strong> Send </strong>
              in WhatsApp to submit your enquiry to K-Luxe Interio.
            </p>

            <button
              onClick={reset}
              className="text-xs font-bold text-gold uppercase tracking-wide hover:underline"
            >
              Send Another Enquiry
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5 bg-forest p-8 shadow-luxe rounded-lg border border-emerald/20"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wide text-gold mb-1.5">
                  Name <span className="text-emerald">*</span>
                </label>

                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Your name"
                  className={`w-full px-3.5 py-3 rounded border text-sm text-ivory bg-charcoal/40 focus:outline-none focus:border-emerald transition-colors ${
                    errors.name ? 'border-rose-500' : 'border-charcoal/30'
                  }`}
                />

                {errors.name && (
                  <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wide text-gold mb-1.5">
                  Phone <span className="text-emerald">*</span>
                </label>

                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  placeholder="+91 97897 73211"
                  className={`w-full px-3.5 py-3 rounded border text-sm text-ivory bg-charcoal/40 focus:outline-none focus:border-emerald transition-colors ${
                    errors.phone ? 'border-rose-500' : 'border-charcoal/30'
                  }`}
                />

                {errors.phone && (
                  <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wide text-gold mb-1.5">
                Type of Interior
              </label>

              <select
                value={form.type}
                onChange={(e) =>
                  setForm({ ...form, type: e.target.value })
                }
                className="w-full px-3.5 py-3 rounded border text-sm text-ivory bg-charcoal/40 focus:outline-none focus:border-emerald"
              >
                {TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wide text-gold mb-1.5">
                Project Location <span className="text-emerald">*</span>
              </label>

              <input
                type="text"
                value={form.location}
                onChange={(e) =>
                  setForm({ ...form, location: e.target.value })
                }
                placeholder="e.g. Anna Nagar, Madurai"
                className={`w-full px-3.5 py-3 rounded border text-sm text-ivory bg-charcoal/40 focus:outline-none focus:border-emerald transition-colors ${
                  errors.location ? 'border-rose-500' : 'border-charcoal/30'
                }`}
              />

              {errors.location && (
                <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.location}
                </p>
              )}
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wide text-gold mb-1.5">
                Message <span className="text-emerald">*</span>
              </label>

              <textarea
                rows={4}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                placeholder="Tell us about your project..."
                className={`w-full px-3.5 py-3 rounded border text-sm text-ivory bg-charcoal/40 focus:outline-none focus:border-emerald transition-colors ${
                  errors.message ? 'border-rose-500' : 'border-charcoal/30'
                }`}
              />

              {errors.message && (
                <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gold text-forest font-bold text-xs uppercase tracking-wide transition-colors hover:bg-gold/90 shadow-soft flex items-center justify-center"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Prepare Consultation Enquiry
            </button>

            <p className="text-center text-[11px] text-charcoal/40 mt-3 font-light">
              Your enquiry opens directly in WhatsApp addressed to {BUSINESS.phone}.
            </p>
          </form>
        )}
      </div>
    </section>
  );
};
