export default function Booking() {
  const calendlyUrl = 'https://calendly.com/your-calendly-username';
  return (
    <section className="booking">
      <h2>Book an Appointment</h2>
      <div
        className="calendly-inline-widget"
        data-url={calendlyUrl}
        style={{ minWidth: '320px', height: '700px' }}
      />
      <p>
        If the scheduler doesn't load, use this link: {' '}
        <a href={calendlyUrl} target="_blank" rel="noreferrer">Open Calendly</a>
      </p>
    </section>
  );
}
