import { SANCTUARY_INFO, SERVICE_NAV_ITEMS } from '../../data/navigation';

export function AppointmentForm() {
  const now = new Date();
  const minimumAppointmentDate = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');
  const inputClassName = 'w-full bg-surface px-3 py-2.5 rounded-lg text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary shadow-xs';

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const notes = formData.get('notes')?.toString().trim();
    const message = [
      'Hello, I would like to request an appointment.',
      `Name: ${formData.get('name')}`,
      `Phone: ${formData.get('phone')}`,
      `Service: ${formData.get('service')}`,
      `Preferred date: ${formData.get('date')}`,
      `Preferred time: ${formData.get('time')}`,
      notes ? `Additional notes: ${notes}` : '',
    ].filter(Boolean).join('\n');

    window.open(`${SANCTUARY_INFO.whatsappBase}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="px-margin md:px-margin-tablet lg:px-margin-desktop pb-space-lg max-w-6xl w-full mx-auto">
      <div className="rounded-2xl bg-surface-container-lowest p-space-md md:p-space-lg shadow-sm">
        <div className="mb-space-md">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-semibold">Book an appointment</span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1">Tell us how we can help</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Choose a preferred date and time. We’ll confirm your appointment with you on WhatsApp.</p>
        </div>
        <form className="grid grid-cols-1 sm:grid-cols-2 gap-space-md" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-space-xs">
            <label className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant" htmlFor="appointment-name">Full name</label>
            <input autoComplete="name" className={inputClassName} id="appointment-name" maxLength={100} name="name" placeholder="Enter your full name" required />
          </div>
          <div className="flex flex-col gap-space-xs">
            <label className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant" htmlFor="appointment-phone">Phone / WhatsApp number</label>
            <input autoComplete="tel" className={inputClassName} id="appointment-phone" maxLength={20} name="phone" placeholder="e.g. +91 98765 43210" required type="tel" />
          </div>
          <div className="flex flex-col gap-space-xs">
            <label className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant" htmlFor="appointment-service">Service</label>
            <select className={inputClassName} defaultValue="" id="appointment-service" name="service" required>
              <option disabled value="">Select a service</option>
              <option value="General consultation">General consultation</option>
              {SERVICE_NAV_ITEMS.map((service) => <option key={service.route} value={service.label}>{service.label}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-space-xs">
            <label className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant" htmlFor="appointment-date">Preferred date</label>
            <input className={inputClassName} id="appointment-date" min={minimumAppointmentDate} name="date" required type="date" />
          </div>
          <div className="flex flex-col gap-space-xs">
            <label className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant" htmlFor="appointment-time">Preferred time</label>
            <select className={inputClassName} defaultValue="" id="appointment-time" name="time" required>
              <option disabled value="">Select a time</option>
              <option value="Morning (9:30 AM–1:30 PM)">Morning (9:30 AM–1:30 PM)</option>
              <option value="Evening (4:00 PM–8:00 PM)">Evening (4:00 PM–8:00 PM)</option>
            </select>
          </div>
          <div className="flex flex-col gap-space-xs sm:col-span-2">
            <label className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant" htmlFor="appointment-notes">Additional notes <span className="normal-case tracking-normal">(optional)</span></label>
            <textarea className={inputClassName} id="appointment-notes" maxLength={500} name="notes" placeholder="Share anything you'd like us to know before your visit" rows={3} />
          </div>
          <div className="sm:col-span-2">
            <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#F3DC96] via-[#E5C062] to-[#B8963E] px-5 py-3 font-label-sm text-label-sm uppercase tracking-wider text-on-secondary-fixed hover:brightness-105 transition-all cursor-pointer" type="submit">
              <span aria-hidden="true" className="material-symbols-outlined text-[18px]">chat</span>
              Continue to WhatsApp
            </button>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-sm">Your request opens in WhatsApp so you can review and send it.</p>
          </div>
        </form>
      </div>
    </section>
  );
}
