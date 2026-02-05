import Accordion from "@/components/Accordion";

export default function Home() {
  return (
    <main className="container" style={{ paddingTop: "6rem" }}>
      <div className="row align-items-start">
        {/* Left: Hero heading and tagline */}
        <div className="col-12 col-lg-8 mb-4">
          <h1 className="mgw-hero-title mb-2">MGW.</h1>
          <p className="mgw-hero-tagline mb-0">You know it makes sense!</p>
        </div>
        {/* Top-right: Welcome message */}
        <div className="col-12 col-lg-4 text-lg-end mb-4">
          <p className="mgw-welcome mb-1">Welcome to My Great Website (MGW).</p>
          <p className="mgw-welcome mb-0">Now with login security!</p>
        </div>
      </div>

      {/* Home Page section */}
      <div className="mt-5">
        <h2 className="mgw-section-title mb-2">Home Page</h2>
        <p className="mgw-section-desc mb-0">Welcome to the secure website demo.</p>
      </div>

      {/* Accordion section */}
      <section className="mt-4">
        <h3 className="mgw-section-title mb-3">Learn more</h3>
        <Accordion />
      </section>
    </main>
  );
}
