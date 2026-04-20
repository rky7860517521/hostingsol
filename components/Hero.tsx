import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container grid md:grid-cols-2 gap-10 items-center">

        <div>
          <h1>Your perfect domain and hosting solutions</h1>
          <p>
            Get domains, web hosting, and WordPress tools, all in one place.
          </p>

          <div className="flex gap-4 mt-4">
            <a href="/contact" className="btn-default">Get Started</a>
            <a href="/pricing" className="btn-default btn-highlighted">View Plans</a>
          </div>
        </div>

        <div>
          <Image src="/images/hero-img.png" width={500} height={400} alt="hero" />
        </div>

      </div>
    </section>
  );
}