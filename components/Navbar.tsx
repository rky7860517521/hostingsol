import Image from "next/image";
import Link from "next/link";
export default function Navbar() {
  return (
    <header className="main-header">
      <nav className="navbar">
        <div className="container flex justify-between items-center">

          <a href="/">
            <Image src="/images/logo.svg" width={120} height={40} alt="logo" />
          </a>

          <ul className="flex gap-6">
            <Link href="/vps">VPS</Link>
            <Link href="/dedicated">Dedicated</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/contact">Contact</Link>
          </ul>

          <a href="/contact" className="btn-default">Get Started</a>

        </div>
      </nav>
    </header>
  );
}