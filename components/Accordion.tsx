export default function Accordion() {
  return (
    <div className="accordion mgw-accordion" id="mgwAccordion">
      <div className="accordion-item">
        <h2 className="accordion-header" id="heading-exporting">
          <button
            className="accordion-button mgw-accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapse-exporting"
            aria-expanded="false"
            aria-controls="collapse-exporting"
          >
            <span className="mgw-accordion-title">What are the benefits of exporting?</span>
            <span className="mgw-accordion-toggle" aria-hidden>
              <svg
                className="mgw-accordion-chevron"
                width="12"
                height="12"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden
              >
                <path
                  fillRule="evenodd"
                  d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
                />
              </svg>
            </span>
          </button>
        </h2>
        <div
          id="collapse-exporting"
          className="accordion-collapse collapse"
          aria-labelledby="heading-exporting"
          data-bs-parent="#mgwAccordion"
        >
          <div className="accordion-body mgw-accordion-body">
            <ul>
              <li>Exporters are larger and perform better than non-exporters.</li>
              <li>Exporters are more resilient to economic shocks.</li>
              <li>Expanding overseas opens up new and lucrative markets for Australian businesses.</li>
              <li>Selling in different markets can help reduce your dependency on any single market.</li>
              <li>Exporting can show you new ways of doing business and teach you management and marketing techniques to boost your business.</li>
              <li>Exporting is an opportunity to make your production more efficient and create long term savings.</li>
            </ul>
            <p className="mgw-accordion-source mb-0">
              Source: Austrade,{" "}
              <a
                href="https://www.austrade.gov.au/News/Economic-analysis/Australian-State-of-Exporters-Report-2022"
                target="_blank"
                rel="noopener noreferrer"
              >
                Australian State of Exporters Report 2022
              </a>
              , accessed 2 February 2023.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
