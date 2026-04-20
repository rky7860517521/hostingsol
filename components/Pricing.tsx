export default function Pricing() {
  return (
    <section className="pricing">
      <div className="container text-center">

        <h2>Pricing Plans</h2>

        <div className="grid md:grid-cols-3 gap-6 mt-8">

          <div className="pricing-card">
            <h3>Basic</h3>
            <p>$2.50 / mo</p>
          </div>

          <div className="pricing-card">
            <h3>Pro</h3>
            <p>$5.50 / mo</p>
          </div>

          <div className="pricing-card">
            <h3>Enterprise</h3>
            <p>$9.50 / mo</p>
          </div>

        </div>

      </div>
    </section>
  );
}