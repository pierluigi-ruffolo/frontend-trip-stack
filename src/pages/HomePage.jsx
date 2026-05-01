import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="home-static">
      <section className="hero-full d-flex align-items-center justify-content-center text-center">
        <div className="hero-overlay"></div>
        <div className="hero-container position-relative text-white px-3">
          <h1 className="display-2 fw-bold mb-3">Oltre ogni confine.</h1>
          <p className="fs-4 mb-4">
            Pianifica il tuo prossimo viaggio indimenticabile con TripStack.
          </p>
          <Link to="/destinations" className="btn btn-main-red shadow-lg">
            Scopri le Destinazioni
          </Link>
        </div>
      </section>
      <section className="container py-5 mt-5">
        <div className="row g-4 text-center">
          <div className="col-md-4">
            <div className="feature-box p-4">
              <div className="icon-circle mb-3">📍</div>
              <h4>Destinazioni Uniche</h4>
              <p className="text-muted">
                Selezioniamo solo i posti più autentici e meno battuti dai
                turisti.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="feature-box p-4 border-highlight">
              <div className="icon-circle mb-3">🛡️</div>
              <h4>Sicurezza Garantita</h4>
              <p className="text-muted">
                Assistenza 24/7 durante tutto il tuo soggiorno per viaggiare
                senza pensieri.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="feature-box p-4">
              <div className="icon-circle mb-3">💰</div>
              <h4>Miglior Prezzo</h4>
              <p className="text-muted">
                Pacchetti su misura che si adattano a ogni tipo di budget.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
