export default function Services() {
  const services = [
    "Dedicated Hosting",
    "WordPress Hosting",
    "VPS Hosting",
    "Shared Hosting",
    "Cloud Hosting",
    "E-commerce Hosting"
  ];

  return (
    <section className="our-services">
      <div className="container">

        <h2 className="text-center mb-10">
          Premium hosting services
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((item, i) => (
            <div key={i} className="service-card">
              <h3>{item}</h3>
              <p>High performance and scalable solution</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}