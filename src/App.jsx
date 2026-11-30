import React, { useEffect, useMemo, useState } from "react";
import { PROPERTIES, FOUNDERS, FAQS, LOCATIONS, mapEmbed, mapLink } from "./data.js";
import "./index.css";

const COMPANY = {
  name: "ONYX INFRASPACE LLP",
  phone: "+91 7000866198",
  email: "hello@onyxinfraspace.in",
  address: "Indore, Madhya Pradesh",
};

const initialForm = {
  name: "",
  phone: "",
  property: PROPERTIES?.[0]?.name || "",
  plotSize: "",
  budget: "",
  visitDate: "",
  message: "",
};

export default function App() {
  const [slide, setSlide] = useState(0);
  // Show one property at a time on phones/tablets; three at a time on desktop.
  const [pageSize, setPageSize] = useState(() =>
    typeof window !== "undefined" && window.innerWidth <= 1000 ? 1 : 3
  );
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [activeLoc, setActiveLoc] = useState(LOCATIONS?.[0] || null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState("");

  const properties = PROPERTIES || [];
  const founders = FOUNDERS || [];
  const locations = LOCATIONS || [];
  const faqs = FAQS || [];
  const total = Math.max(1, Math.ceil(properties.length / pageSize));
  const visible = useMemo(
    () => properties.slice(slide * pageSize, slide * pageSize + pageSize),
    [properties, slide]
  );

  // Keep the property carousel responsive when the device rotates or resizes.
  useEffect(() => {
    const updatePageSize = () => setPageSize(window.innerWidth <= 1000 ? 1 : 3);
    window.addEventListener("resize", updatePageSize);
    return () => window.removeEventListener("resize", updatePageSize);
  }, []);

  useEffect(() => {
    setSlide((current) => Math.min(current, Math.max(0, total - 1)));
  }, [total]);

  useEffect(() => {
    if (paused || total <= 1) return undefined;
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % total);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  // Automatically rotate images while a property details modal is open.
  useEffect(() => {
    if (!selected || galleryPaused) return undefined;

    const images = selected.images?.length ? selected.images : [selected.img];
    if (images.length <= 1) return undefined;

    const timer = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % images.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [selected, galleryPaused]);

  useEffect(() => {
    if (!selected) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const updateForm = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submitInquiry = (event) => {
  event.preventDefault();
  setFormError("");

  const phone = form.phone.replace(/\D/g, "");

  if (!/^[6-9]\d{9}$/.test(phone)) {
    setFormError("Please enter a valid 10-digit Indian mobile number.");
    return;
  }

  const whatsappNumber = "917000866198";

  const whatsappMessage = `
New Property Enquiry - ONYX INFRASPACE LLP

Name: ${form.name}
Mobile: ${form.phone}
Property: ${form.property}
Plot Size: ${form.plotSize || "Not specified"}
Budget: ${form.budget || "Not specified"}
Visit Date: ${form.visitDate || "Not specified"}
Message: ${form.message || "No additional message"}
`;

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank");
};

  const changeSlide = (direction) => {
    setSlide((current) => (current + direction + total) % total);
  };

  return (
    <div className="onyx-site">
      <div className="announcement">
        <div className="site-container announcement-inner">
          <span><i className="mini-dot" /> Indore, Madhya Pradesh</span>
          <span className="announcement-right">Thoughtfully planned spaces. Confident investments.</span>
        </div>
      </div>

      <header className="site-header">
        <div className="site-container nav-inner">
          <a className="brand" href="#home" aria-label="ONYX Infraspace home">
            <span className="brand-mark">O</span>
            <span className="brand-copy">
              <strong>ONYX</strong>
              <small>INFRASPACE LLP · INDORE</small>
            </span>
          </a>

          <button
            className="mobile-menu-button"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span /><span />
          </button>

          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`}>
            <a href="#properties" onClick={() => setMenuOpen(false)}>Properties</a>
            <a href="#locations" onClick={() => setMenuOpen(false)}>Locations</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>Our Story</a>
            <a href="#founders" onClick={() => setMenuOpen(false)}>Leadership</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQs</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
          <button className="button button-dark nav-cta" onClick={() => scrollTo("contact")}>
            Schedule a Visit <span>↗</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-image" role="img" aria-label="Premium plotted township development" />
          <div className="hero-overlay" />
          <div className="site-container hero-content">
            <div className="eyebrow eyebrow-light"><span /> LAND THAT MOVES YOU FORWARD</div>
            <h1>Find your place.<br /><em>Build your future.</em></h1>
            <p className="hero-description">
              Discover thoughtfully planned plotted developments in Indore,
              where location, lifestyle and long-term value come together.
            </p>
            <div className="hero-actions">
              <button className="button button-gold" onClick={() => scrollTo("properties")}>
                Explore Developments <span>↗</span>
              </button>
              <button className="button button-outline-light" onClick={() => scrollTo("locations")}>
                <span className="pin-icon">⌖</span> Explore Locations
              </button>
            </div>
            <div className="hero-proof">
              <div><strong>{properties.length || 9}+</strong><span>Developments</span></div>
              <div><strong>{locations.length || 6}</strong><span>Key locations</span></div>
              <div><strong>Indore</strong><span>Our home market</span></div>
            </div>
          </div>
          <div className="hero-caption">
            <span>01 / 03</span><span>Thoughtful spaces. Lasting value.</span>
          </div>
        </section>

        <section className="trust-strip">
          <div className="site-container trust-inner">
            <span>LOCAL KNOWLEDGE</span><i />
            <span>PERSONAL SITE VISITS</span><i />
            <span>PROPERTY GUIDANCE</span><i />
            <span>INDORE, MP</span>
          </div>
        </section>

        <section className="section properties-section" id="properties">
          <div className="site-container">
            <div className="section-heading heading-row">
              <div>
                <div className="eyebrow">— EXPLORE OUR PORTFOLIO</div>
                <h2>Spaces with <em>potential.</em></h2>
                <p className="section-intro">
                  Explore our plotted developments, compare the details and find a location
                  that feels right for your next move.
                </p>
              </div>
              <div className="slider-controls">
                <button aria-label="Previous properties" onClick={() => changeSlide(-1)}>←</button>
                <button aria-label="Next properties" onClick={() => changeSlide(1)}>→</button>
              </div>
            </div>

            {properties.length ? (
              <>
                <div className="property-grid" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
                  {visible.map((property) => (
                    <article className="property-card" key={property.id}>
                      <button className="property-image-button" onClick={() => {
  setActiveImage(0);
  setSelected(property);
}} aria-label={`View ${property.name}`}>
                        <img src={property.img} alt={property.name} loading="lazy" />
                        <span className="property-tag">{property.tag}</span>
                        <span className="image-arrow">↗</span>
                      </button>
                      <div className="property-content">
                        <div className="property-location">⌖ {property.location}</div>
                        <h3>{property.name}</h3>
                        <p className="property-description">{property.desc}</p>
                        <div className="property-meta">
                          <div><small>PRICE / STARTING</small><strong>{property.price}</strong></div>
                          <div><small>PLOT OPTIONS</small><strong>{property.plots?.length || 0} sizes</strong></div>
                        </div>
                        <div className="nearby-line">Nearby: {property.nearby}</div>
                        <div className="property-actions">
                          <button className="text-link" onClick={() => {
                            setActiveImage(0);
                            setGalleryPaused(false);
                            setSelected(property);
                          }}>Explore property <span>↗</span></button>
                          <a href={mapLink(property.location)} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>View map ↗</a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
                <div className="slider-bottom">
                  <div className="slider-dots">
                    {Array.from({ length: total }).map((_, index) => (
                      <button key={index} className={slide === index ? "active" : ""} aria-label={`Go to slide ${index + 1}`} onClick={() => setSlide(index)} />
                    ))}
                  </div>
                  <button className="autoplay-toggle" onClick={() => setPaused((value) => !value)}>
                    {paused ? "▶ Resume slideshow" : "Ⅱ Pause slideshow"}
                  </button>
                  <span className="slide-count">{String(slide + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
                </div>
              </>
            ) : <p className="empty-state">Add property entries to PROPERTIES in data.js to display your developments.</p>}
          </div>
        </section>

        <section className="location-section section" id="locations">
          <div className="site-container">
            <div className="location-intro">
              <div className="eyebrow eyebrow-light">— FIND YOUR NEIGHBOURHOOD</div>
              <h2>Well placed.<br /><em>Well connected.</em></h2>
              <p>Explore the areas where our developments take shape. Select a location to view its map and plan your visit.</p>
            </div>
            <div className="location-explorer">
              <div className="location-list">
                {locations.map((location) => (
                  <button key={location.area} className={`location-option ${activeLoc?.area === location.area ? "active" : ""}`} onClick={() => setActiveLoc(location)}>
                    <span className="location-number">{String(locations.indexOf(location) + 1).padStart(2, "0")}</span>
                    <span className="location-option-copy"><strong>{location.area}</strong><small>{location.count} · {location.note}</small></span>
                    <span className="location-chevron">↗</span>
                  </button>
                ))}
                {!locations.length && <p className="empty-state">Add locations to LOCATIONS in data.js.</p>}
              </div>
              <div className="location-map-panel">
                {activeLoc && <iframe title={`${activeLoc.area} map`} src={mapEmbed(activeLoc.query)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />}
                <div className="map-panel-footer">
                  <div><small>SELECTED AREA</small><strong>{activeLoc?.area || "Indore"}</strong></div>
                  {activeLoc && <a className="button button-gold" href={mapLink(activeLoc.query)} target="_blank" rel="noreferrer">Get directions ↗</a>}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="site-container about-grid">
            <div className="about-visual">
              <img src="/images/prop2.jpg" alt="Planned residential development" loading="lazy" />
              <div className="about-image-note"><span>ONYX</span><small>Built around your aspirations</small></div>
            </div>
            <div className="about-copy">
              <div className="eyebrow">— THE ONYX APPROACH</div>
              <h2>More than land.<br /><em>A place to belong.</em></h2>
              <p>
                At ONYX INFRASPACE LLP, we believe a good property decision begins
                with clarity. Our focus is on helping buyers explore plotted developments
                with practical information, location guidance and personal assistance.
              </p>
              <div className="benefit-list">
                <div><span>01</span><p><strong>Guided property discovery</strong><small>Understand project details and available plot options.</small></p></div>
                <div><span>02</span><p><strong>Location-led decisions</strong><small>Explore neighbourhoods and map directions before visiting.</small></p></div>
                <div><span>03</span><p><strong>Personal assistance</strong><small>Get support from your first enquiry through your site visit.</small></p></div>
              </div>
              <button className="button button-dark" onClick={() => scrollTo("contact")}>Connect with our team <span>↗</span></button>
            </div>
          </div>
        </section>

        <section className="values-band">
          <div className="site-container values-inner">
            <div><span className="eyebrow eyebrow-light">OUR PROMISE</span><h2>A more considered<br /><em>way to choose.</em></h2></div>
            <p>Good decisions come from asking the right questions. We help you understand the location, the available options and the next steps — with a personal conversation, not pressure.</p>
            <button className="button button-outline-light" onClick={() => scrollTo("contact")}>Start a conversation ↗</button>
          </div>
        </section>

        <section className="section founders-section" id="founders">
          <div className="site-container">
            <div className="section-heading">
              <div className="eyebrow">— THE PEOPLE BEHIND ONYX</div>
              <h2>Leadership with <em>purpose.</em></h2>
              <p className="section-intro">Meet the people guiding our vision and connecting customers with the right property opportunities.</p>
            </div>
            <div className="founder-grid">
              {founders.map((founder) => (
                <article className="founder-card" key={founder.name}>
                  <div className="founder-photo"><img src={founder.img} alt={founder.name} loading="lazy" /></div>
                  <div className="founder-info"><small>{founder.role}</small><h3>{founder.name}</h3><p>{founder.about}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="site-container faq-layout">
            <div>
              <div className="eyebrow">— GOOD TO KNOW</div>
              <h2>Questions,<br /><em>answered.</em></h2>
              <p className="section-intro">A few helpful details before you take the next step.</p>
              <button className="text-link faq-contact-link" onClick={() => scrollTo("contact")}>Have another question? Contact us ↗</button>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div className={`faq-item ${openFaq === index ? "open" : ""}`} key={index}>
                  <button className="faq-question" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>
                    <span>{faq.q}</span><b>{openFaq === index ? "−" : "+"}</b>
                  </button>
                  {openFaq === index && <div className="faq-answer">{faq.a}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="site-container contact-grid">
            <div className="contact-copy">
              <div className="eyebrow eyebrow-light">— YOUR NEXT STEP</div>
              <h2>Let's find the<br /><em>right place.</em></h2>
              <p>Tell us what you're looking for. Our team can help you explore available developments and arrange a site visit.</p>
              <div className="contact-details">
                <div><span>VISIT</span><strong>{COMPANY.name}</strong><small>{COMPANY.address}</small></div>
                <div><span>CALL</span><a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}>{COMPANY.phone}</a></div>
                <div><span>EMAIL</span><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div>
              </div>
              <div className="contact-map">
                <iframe title="ONYX office location" src={mapEmbed("Vijay Nagar Indore, Madhya Pradesh")} loading="lazy" />
              </div>
            </div>

            <div className="inquiry-panel">
              <div className="form-heading"><span>PROPERTY ENQUIRY</span><h3>Plan your site visit.</h3><p>Share a few details and we'll get in touch.</p></div>
              {sent ? (
                <div className="success-panel">
                  <div className="success-icon">✓</div>
                  <h3>Thank you, {form.name}.</h3>
                  <p>Your enquiry for <strong>{form.property}</strong> has been recorded in this demo interface. Connect the form to your backend to receive and store real enquiries.</p>
                  <button className="button button-dark" onClick={() => { setSent(false); setForm(initialForm); }}>Send another enquiry</button>
                </div>
              ) : (
                <form className="inquiry-form" onSubmit={submitInquiry}>
                  <div className="form-row">
                    <label>Full name<input name="name" value={form.name} onChange={updateForm} placeholder="Your full name" required /></label>
                    <label>Mobile number<input name="phone" value={form.phone} onChange={updateForm} placeholder="10-digit mobile" inputMode="numeric" maxLength={10} required /></label>
                  </div>
                  <label>Interested property
                    <select name="property" value={form.property} onChange={updateForm} required>
                      {properties.map((property) => <option key={property.id} value={property.name}>{property.name}</option>)}
                    </select>
                  </label>
                  <div className="form-row">
                    <label>Preferred plot size <input name="plotSize" value={form.plotSize} onChange={updateForm} placeholder="e.g. 1000 sq. ft." /></label>
                    <label>Approx. budget
                      <select name="budget" value={form.budget} onChange={updateForm}>
                        <option value="">Select budget</option><option>Below ₹10 lakh</option><option>₹10–20 lakh</option><option>₹20–35 lakh</option><option>₹35 lakh+</option><option>Discuss with me</option>
                      </select>
                    </label>
                  </div>
                  <label>Preferred site visit date<input type="date" name="visitDate" value={form.visitDate} onChange={updateForm} min={new Date().toISOString().split("T")[0]} /></label>
                  <label>Anything you'd like us to know? <textarea name="message" rows="3" value={form.message} onChange={updateForm} placeholder="Tell us about your requirements..." /></label>
                  {formError && <p className="form-error" role="alert">{formError}</p>}
                  <button className="button button-gold submit-button" type="submit">Submit enquiry <span>↗</span></button>
                  <small className="form-privacy">By submitting, you agree to be contacted regarding your property enquiry.</small>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-container footer-main">
          <div className="footer-brand-block">
            <a className="brand brand-footer" href="#home"><span className="brand-mark">O</span><span className="brand-copy"><strong>ONYX</strong><small>INFRASPACE LLP · INDORE</small></span></a>
            <p>Thoughtfully planned plotted developments and property guidance in Indore, Madhya Pradesh.</p>
            <span className="footer-partner">Affiliate partner: <strong>Shivalay Home</strong></span>
          </div>
          <div className="footer-column"><h4>EXPLORE</h4><a href="#properties">Properties</a><a href="#locations">Locations & maps</a><a href="#about">Our story</a><a href="#founders">Leadership</a></div>
          <div className="footer-column"><h4>INFORMATION</h4><a href="#faq">FAQs</a><a href="#contact">Book a site visit</a><a href="#contact">Contact us</a></div>
          <div className="footer-column"><h4>GET IN TOUCH</h4><a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}>{COMPANY.phone}</a><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a><span>{COMPANY.address}</span></div>
        </div>
        <div className="site-container footer-bottom"><span>© {new Date().getFullYear()} ONYX INFRASPACE LLP. All rights reserved.</span><a href="#home"></a></div>
      </footer>

      {selected && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => { setSelected(null); setGalleryPaused(false); }}>
          <div className="property-modal" role="dialog" aria-modal="true" aria-label={`${selected.name} details`} onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" aria-label="Close details" onClick={() => { setSelected(null); setGalleryPaused(false); }}>×</button>
            <div className="modal-gallery">
              <div className="modal-image">
                <img
                  src={(selected.images?.length ? selected.images : [selected.img])[activeImage]}
                  alt={`${selected.name} image ${activeImage + 1}`}
                />

                {(selected.images?.length || 0) > 1 && (
                  <>
                    <button
                      type="button"
                      className="gallery-arrow gallery-prev"
                      aria-label="Previous image"
                      onClick={() => {
                        const imageCount = selected.images.length;
                        setActiveImage((current) => (current - 1 + imageCount) % imageCount);
                      }}
                    >‹</button>
                    <button
                      type="button"
                      className="gallery-arrow gallery-next"
                      aria-label="Next image"
                      onClick={() => {
                        const imageCount = selected.images.length;
                        setActiveImage((current) => (current + 1) % imageCount);
                      }}
                    >›</button>
                  </>
                )}

                <span className="gallery-count">
                  {activeImage + 1} / {(selected.images?.length || 1)}
                </span>
              </div>

              {(selected.images?.length || 0) > 1 && (
                <>
                  <div className="gallery-thumbnails">
                    {selected.images.map((image, index) => (
                      <button
                        type="button"
                        key={`${image}-${index}`}
                        className={activeImage === index ? "active" : ""}
                        aria-label={`Show image ${index + 1}`}
                        aria-pressed={activeImage === index}
                        onClick={() => setActiveImage(index)}
                      >
                        <img src={image} alt={`${selected.name} thumbnail ${index + 1}`} />
                      </button>
                    ))}
                  </div>
                  <div className="gallery-toolbar">
                    <span>Image {activeImage + 1} of {selected.images.length}</span>
                    <button
                      type="button"
                      className="gallery-autoplay"
                      onClick={() => setGalleryPaused((value) => !value)}
                    >
                      {galleryPaused ? "▶ Resume slideshow" : "Ⅱ Pause slideshow"}
                    </button>
                  </div>
                </>
              )}
            </div>
            <div className="modal-content">
              <div className="eyebrow">{selected.tag} · PROPERTY DETAILS</div>
              <h2>{selected.name}</h2>
              <p className="modal-location">⌖ {selected.location} <span>·</span> {selected.price}</p>
              <p className="modal-description">{selected.desc}</p>
              <p className="modal-nearby"><strong>Nearby:</strong> {selected.nearby}</p>
              <div className="modal-map"><iframe title={`${selected.name} map`} src={mapEmbed(selected.location)} loading="lazy" /></div>
              <a className="text-link" href={mapLink(selected.location)} target="_blank" rel="noreferrer">Open in Google Maps ↗</a>
              <h3 className="modal-subtitle">Available plot options</h3>
              {selected.plots?.length ? (
                <div className="plot-table-wrap"><table className="plot-table"><thead><tr><th>Plot size</th><th>Price</th><th>Facing</th><th>Status</th></tr></thead><tbody>
                  {selected.plots.map((plot, index) => <tr key={index}><td>{plot.size}</td><td>{plot.price}</td><td>{plot.facing}</td><td>{plot.avail}</td></tr>)}
                </tbody></table></div>
              ) : <p>Contact our team for current plot options.</p>}
              <h3 className="modal-subtitle">Amenities</h3>
              <div className="amenity-chips">{(selected.amenities || []).map((amenity) => <span key={amenity}>✓ {amenity}</span>)}</div>
              <button className="button button-dark modal-enquire" onClick={() => { setForm((current) => ({ ...current, property: selected.name })); setSelected(null); window.setTimeout(() => scrollTo("contact"), 100); }}>Enquire about this property ↗</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
