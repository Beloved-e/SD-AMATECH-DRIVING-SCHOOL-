import {useEffect, useState, type FormEvent} from 'react';
import {Check, Clock, Copy, Mail, MapPin, MessageSquare, Phone} from 'lucide-react';
import {PRICE_LIST, SCHOOL_INFO, formatNaira} from '../data/schoolData';

interface ContactEnrollmentProps {
  selectedBaseId: string;
  includeRegistration: boolean;
  selectedAddonIds: string[];
  estimatedTotal: number;
  serviceInquiryNote?: string;
}

interface SavedSubmission {
  refCode: string;
  fullName: string;
  phone: string;
  email: string;
  startDate: string;
  schedule: string;
  notes: string;
  summaryText: string;
  total: number;
}

const STORAGE_KEY = 'sdamatech_last_inquiry_v1';

const SCHEDULES = ['Morning Session', 'Midday Session', 'Afternoon Session', 'Flexible / Home Service'];

export function ContactEnrollment({
  selectedBaseId,
  includeRegistration,
  selectedAddonIds,
  estimatedTotal,
  serviceInquiryNote,
}: ContactEnrollmentProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [startDate, setStartDate] = useState('');
  const [schedule, setSchedule] = useState(SCHEDULES[0]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (serviceInquiryNote) {
      setNotes(`Inquiry regarding: ${serviceInquiryNote}`);
    }
  }, [serviceInquiryNote]);
  const [errors, setErrors] = useState<{fullName?: string; phone?: string; email?: string}>({});
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SavedSubmission | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedSubmission) : null;
    } catch {
      return null;
    }
  });

  const baseItem = PRICE_LIST.find((item) => item.id === selectedBaseId);
  const selectedAddons = PRICE_LIST.filter((item) => selectedAddonIds.includes(item.id));

  const planLines: string[] = [];
  if (includeRegistration) planLines.push(`New Student Registration (${formatNaira(SCHOOL_INFO.registrationFee)})`);
  if (baseItem) planLines.push(`${baseItem.label} (${formatNaira(baseItem.price)})`);
  else if (selectedBaseId === 'external-only') planLines.push('Documents / External FRSC Only');
  selectedAddons.forEach((a) => planLines.push(`${a.label} (${formatNaira(a.price)})`));

  const handleCopy = async (value: string, key: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleEditSubmitted = () => {
    if (submitted) {
      setFullName(submitted.fullName);
      setPhone(submitted.phone);
      setEmail(submitted.email);
      setStartDate(submitted.startDate);
      setSchedule(submitted.schedule);
      setNotes(submitted.notes);
    }
    setSubmitted(null);
  };

  const handleStartNew = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setStartDate('');
    setSchedule(SCHEDULES[0]);
    setNotes('');
    setErrors({});
    setSubmitted(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const buildMessageBody = (data: SavedSubmission) => {
    return [
      `Hello S.D. Amatech Driving School,`,
      ``,
      `I would like to register / make an inquiry (Ref: ${data.refCode}).`,
      `Name: ${data.fullName}`,
      `Phone: ${data.phone}`,
      data.email ? `Email: ${data.email}` : null,
      data.startDate ? `Preferred Start Date: ${data.startDate}` : null,
      `Preferred Schedule: ${data.schedule}`,
      ``,
      `Selected Plan:`,
      data.summaryText,
      `Estimated Total: ${formatNaira(data.total)}`,
      data.notes ? `\nNotes: ${data.notes}` : null,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: {fullName?: string; phone?: string; email?: string} = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      nextErrors.phone = 'Please enter a valid Nigerian phone number (at least 10 digits).';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave this blank.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const refCode = `AMT-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: SavedSubmission = {
      refCode,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      startDate,
      schedule,
      notes: notes.trim(),
      summaryText: planLines.length > 0 ? planLines.map((l) => `- ${l}`).join('\n') : '- General Inquiry',
      total: estimatedTotal,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setSubmitted(record);
  };

  const whatsappUrl = submitted
    ? `https://wa.me/${SCHOOL_INFO.phones[0].intl}?text=${encodeURIComponent(buildMessageBody(submitted))}`
    : `https://wa.me/${SCHOOL_INFO.phones[0].intl}?text=${encodeURIComponent(
        'Hello S.D. Amatech Driving School, I would like to ask about driving lessons.',
      )}`;

  const mailtoUrl = submitted
    ? `mailto:${SCHOOL_INFO.email}?subject=${encodeURIComponent(
        `Driving School Enrollment Inquiry — ${submitted.fullName} (${submitted.refCode})`,
      )}&body=${encodeURIComponent(buildMessageBody(submitted))}`
    : `mailto:${SCHOOL_INFO.email}`;

  return (
    <section id="contact" className="scroll-mt-20 bg-[#FAF9F7] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Official Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#74222D]">Enroll & Contact</p>
            <h2
              className="font-display mt-2 font-bold tracking-tight text-[#1C1718] leading-[1.06]"
              style={{fontSize: 'clamp(2rem, 3.6vw, 3rem)'}}
            >
              Visit Jesus Plaza or reach our instructors directly.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C5254] sm:text-base">
              Call, email, or send your selected plan on WhatsApp to confirm your start date and
              session time.
            </p>

            <div className="mt-8 divide-y divide-[#E0D9D2] border-t border-b border-[#E0D9D2]">
              {/* Address */}
              <div className="flex items-start justify-between gap-4 py-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#74222D]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#5C5254]">Office & Training Point</p>
                    <p className="mt-0.5 text-sm font-medium text-[#1C1718] leading-snug">
                      {SCHOOL_INFO.address}
                    </p>
                    <a
                      href={SCHOOL_INFO.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-xs font-semibold text-[#74222D] hover:underline"
                    >
                      Get directions on Google Maps
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(SCHOOL_INFO.address, 'address')}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#E0D9D2] text-[#5C5254] transition-colors hover:bg-[#F2EFEA] hover:text-[#1C1718]"
                  aria-label="Copy school address"
                >
                  {copiedField === 'address' ? (
                    <Check className="h-3.5 w-3.5 text-[#74222D]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-3 py-4">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#74222D]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#5C5254]">Opening Days & Time</p>
                  <p className="mt-0.5 text-sm font-medium text-[#1C1718]">
                    {SCHOOL_INFO.openingDays} · {SCHOOL_INFO.openingHours}
                  </p>
                </div>
              </div>

              {/* Phone Numbers */}
              <div className="py-4">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#74222D]" aria-hidden="true" />
                  <div className="w-full">
                    <p className="text-xs font-semibold text-[#5C5254]">Phone Lines</p>
                    <div className="mt-1.5 space-y-2">
                      {SCHOOL_INFO.phones.map((ph) => (
                        <div key={ph.raw} className="flex items-center justify-between gap-3">
                          <a
                            href={`tel:${ph.raw}`}
                            className="font-mono-num text-sm font-semibold text-[#1C1718] transition-colors hover:text-[#74222D]"
                          >
                            {ph.display}
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy(ph.raw, ph.raw)}
                            className="inline-flex items-center gap-1 rounded-md border border-[#E0D9D2] px-2.5 py-1 text-xs font-medium text-[#5C5254] transition-colors hover:bg-[#F2EFEA] hover:text-[#1C1718]"
                          >
                            {copiedField === ph.raw ? (
                              <>
                                <Check className="h-3 w-3 text-[#74222D]" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start justify-between gap-4 py-4">
                <div className="flex items-start gap-3 min-w-0">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#74222D]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#5C5254]">Email Address</p>
                    <a
                      href={`mailto:${SCHOOL_INFO.email}`}
                      className="mt-0.5 block truncate text-sm font-semibold text-[#1C1718] transition-colors hover:text-[#74222D]"
                    >
                      {SCHOOL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(SCHOOL_INFO.email, 'email')}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#E0D9D2] text-[#5C5254] transition-colors hover:bg-[#F2EFEA] hover:text-[#1C1718]"
                  aria-label="Copy school email address"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-3.5 w-3.5 text-[#74222D]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${SCHOOL_INFO.phones[0].intl}?text=${encodeURIComponent(
                  'Hello S.D. Amatech Driving School, I would like to enroll for driving lessons.',
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#1C1718]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#1C1718] transition-colors hover:border-[#74222D] hover:text-[#74222D]"
              >
                <MessageSquare className="h-4 w-4 text-[#74222D]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={`tel:${SCHOOL_INFO.phones[0].raw}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#1C1718]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#1C1718] transition-colors hover:border-[#74222D] hover:text-[#74222D]"
              >
                <Phone className="h-4 w-4 text-[#74222D]" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Right: Registration Inquiry Form / Confirmation */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E0D9D2] bg-white p-6 sm:p-8">
              {submitted ? (
                <div>
                  <div className="flex items-start justify-between gap-4 border-b border-[#E0D9D2] pb-5">
                    <div>
                      <p className="text-xs font-semibold text-[#74222D]">
                        Inquiry Prepared · Ref {submitted.refCode}
                      </p>
                      <h3 className="font-display mt-1 text-2xl font-bold text-[#1C1718] sm:text-3xl">
                        Ready to send to S.D. Amatech
                      </h3>
                      <p className="mt-1.5 text-sm text-[#5C5254]">
                        Your details are saved on this device. Send your reservation directly via
                        WhatsApp or email below so an instructor can confirm your slot.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-5 space-y-2.5 text-sm">
                    <div className="flex justify-between gap-4 border-b border-[#E0D9D2]/60 pb-2">
                      <dt className="text-[#5C5254]">Full Name</dt>
                      <dd className="font-medium text-[#1C1718] text-right">{submitted.fullName}</dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#E0D9D2]/60 pb-2">
                      <dt className="text-[#5C5254]">Phone Number</dt>
                      <dd className="font-mono-num font-medium text-[#1C1718] text-right">
                        {submitted.phone}
                      </dd>
                    </div>
                    {submitted.startDate && (
                      <div className="flex justify-between gap-4 border-b border-[#E0D9D2]/60 pb-2">
                        <dt className="text-[#5C5254]">Preferred Start Date</dt>
                        <dd className="font-medium text-[#1C1718] text-right">
                          {submitted.startDate}
                        </dd>
                      </div>
                    )}
                    <div className="flex justify-between gap-4 border-b border-[#E0D9D2]/60 pb-2">
                      <dt className="text-[#5C5254]">Schedule</dt>
                      <dd className="font-medium text-[#1C1718] text-right">{submitted.schedule}</dd>
                    </div>
                    <div className="pt-1">
                      <dt className="text-[#5C5254]">Selected Plan</dt>
                      <dd className="mt-1.5 whitespace-pre-line rounded-md border border-[#E0D9D2] bg-[#FAF9F7] p-3 text-xs leading-relaxed text-[#1C1718]">
                        {submitted.summaryText}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 pt-2">
                      <dt className="font-semibold text-[#1C1718]">Estimated Total</dt>
                      <dd className="font-mono-num text-lg font-bold text-[#74222D]">
                        {formatNaira(submitted.total)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md bg-[#74222D] px-5 py-3 text-sm font-semibold text-[#FAF9F7] transition-colors hover:bg-[#611C26] whitespace-nowrap"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={mailtoUrl}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md border border-[#1C1718]/20 bg-white px-5 py-3 text-sm font-semibold text-[#1C1718] transition-colors hover:border-[#74222D] hover:text-[#74222D] whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleEditSubmitted}
                      className="text-xs font-medium text-[#5C5254] underline underline-offset-4 transition-colors hover:text-[#1C1718]"
                    >
                      Edit details
                    </button>
                    <button
                      type="button"
                      onClick={handleStartNew}
                      className="text-xs font-medium text-[#74222D] underline underline-offset-4 transition-colors hover:text-[#4A151D]"
                    >
                      Start new registration
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E0D9D2] pb-4">
                    <h3 className="font-display text-2xl font-bold text-[#1C1718]">
                      Student Registration Form
                    </h3>
                    <span className="font-mono-num text-sm font-semibold text-[#74222D]">
                      Est. {formatNaira(estimatedTotal)}
                    </span>
                  </div>

                  {/* Selected plan readout */}
                  <div className="mt-4 rounded-lg border border-[#E0D9D2] bg-[#FAF9F7] p-3.5">
                    <p className="text-xs font-semibold text-[#5C5254]">Selected Plan Summary</p>
                    <p className="mt-1 text-sm font-medium text-[#1C1718]">
                      {planLines.length > 0 ? planLines.join(' · ') : 'General driving inquiry'}
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="enroll-name" className="block text-xs font-semibold text-[#1C1718]">
                        Full Name *
                      </label>
                      <input
                        id="enroll-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({...prev, fullName: undefined}));
                        }}
                        placeholder="e.g. Chinedu Okafor"
                        className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#E0D9D2] bg-[#FAF9F7] px-3.5 py-2 text-sm text-[#1C1718] placeholder:text-[#786D6F] focus:border-[#74222D] focus:bg-white focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs font-medium text-[#8B2B38]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enroll-phone" className="block text-xs font-semibold text-[#1C1718]">
                        Phone Number *
                      </label>
                      <input
                        id="enroll-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({...prev, phone: undefined}));
                        }}
                        placeholder="e.g. 0803 000 0000"
                        className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#E0D9D2] bg-[#FAF9F7] px-3.5 py-2 text-sm text-[#1C1718] placeholder:text-[#786D6F] focus:border-[#74222D] focus:bg-white focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-[#8B2B38]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enroll-email" className="block text-xs font-semibold text-[#1C1718]">
                        Email (Optional)
                      </label>
                      <input
                        id="enroll-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
                        }}
                        placeholder="you@example.com"
                        className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#E0D9D2] bg-[#FAF9F7] px-3.5 py-2 text-sm text-[#1C1718] placeholder:text-[#786D6F] focus:border-[#74222D] focus:bg-white focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-[#8B2B38]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enroll-date" className="block text-xs font-semibold text-[#1C1718]">
                        Preferred Start Date
                      </label>
                      <input
                        id="enroll-date"
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#E0D9D2] bg-[#FAF9F7] px-3.5 py-2 text-sm text-[#1C1718] focus:border-[#74222D] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enroll-schedule"
                        className="block text-xs font-semibold text-[#1C1718]"
                      >
                        Preferred Schedule
                      </label>
                      <select
                        id="enroll-schedule"
                        value={schedule}
                        onChange={(e) => setSchedule(e.target.value)}
                        className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#E0D9D2] bg-[#FAF9F7] px-3.5 py-2 text-sm text-[#1C1718] focus:border-[#74222D] focus:bg-white focus:outline-none"
                      >
                        {SCHEDULES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="enroll-notes" className="block text-xs font-semibold text-[#1C1718]">
                        Additional Notes (Optional)
                      </label>
                      <textarea
                        id="enroll-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Mention your home service area, corporate team size, or any driving experience."
                        className="mt-1.5 block w-full rounded-md border border-[#E0D9D2] bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#1C1718] placeholder:text-[#786D6F] focus:border-[#74222D] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#74222D] px-6 py-3 text-sm font-semibold text-[#FAF9F7] transition-colors duration-150 hover:bg-[#611C26]"
                  >
                    Prepare Registration Summary
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
