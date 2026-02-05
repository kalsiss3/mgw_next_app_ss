type AccordionItem = {
  id: string;
  title: string;
  body: string;
};

const accordionItems: AccordionItem[] = [
  {
    id: "mission",
    title: "What is MGW?",
    body: "My Great Website is a simple demo app that highlights a secure, modern experience built with Next.js and Bootstrap.",
  },
  {
    id: "security",
    title: "How is it kept secure?",
    body: "Authentication, thoughtful UI defaults, and modern tooling help keep your data safer while delivering a great experience.",
  },
  {
    id: "getting-started",
    title: "How do I get started?",
    body: "Explore the pages, log in, and try the sample flows. The goal is to show how fast and intuitive the experience can be.",
  },
];

export default function Accordion() {
  return (
    <div className="accordion" id="mgwAccordion">
      {accordionItems.map((item, index) => (
        <div className="accordion-item" key={item.id}>
          <h2 className="accordion-header" id={`heading-${item.id}`}>
            <button
              className={`accordion-button ${index === 0 ? "" : "collapsed"}`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target={`#collapse-${item.id}`}
              aria-expanded={index === 0 ? "true" : "false"}
              aria-controls={`collapse-${item.id}`}
            >
              {item.title}
            </button>
          </h2>
          <div
            id={`collapse-${item.id}`}
            className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
            aria-labelledby={`heading-${item.id}`}
            data-bs-parent="#mgwAccordion"
          >
            <div className="accordion-body">{item.body}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
