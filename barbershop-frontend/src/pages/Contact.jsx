export default function Contact() {
  const phoneNumber = '(555) 123-4567'
  return (
    <section className="contact">
      <h2>Contact</h2>
      <p>Phone: <a href="tel:+15551234567">{phoneNumber}</a></p>
    </section>
  )
}
