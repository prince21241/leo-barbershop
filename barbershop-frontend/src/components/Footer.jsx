export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <p>© {year} Cut N Town Barbershop</p>
    </footer>
  )
}
