import { profile } from '../data/profile'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-page px-gutter py-8 text-sm text-muted">
        <p>
          © {currentYear} {profile.name}
        </p>
      </div>
    </footer>
  )
}

export default Footer
