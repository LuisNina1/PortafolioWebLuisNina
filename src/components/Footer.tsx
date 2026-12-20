import { profile } from '../data/profile'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer>
      <p>
        © {currentYear} {profile.name}
      </p>
    </footer>
  )
}

export default Footer
