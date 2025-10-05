import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="home">
      <h1>Cut N Town Barbershop</h1>
      <p>Fresh cuts, clean fades, and classic style. Walk-ins welcome.</p>
      <div className="home__cta">
        <Link to="/booking" className="button">Book an Appointment</Link>
      </div>
    </section>
  )
}
