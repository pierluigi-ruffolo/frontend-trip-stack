import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8000/api/destinations/",
        );
        setDestinations(response.data.results);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDestinations();
  }, []);

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-danger" role="status"></div>
      </div>
    );

  return (
    <div className="container py-5">
      <div className="row mb-5">
        <div className="col-12 text-center">
          <h6 className="text-danger fw-bold text-uppercase tracking-widest">
            Esplora
          </h6>
          <h1 className="display-4 fw-black">
            Prossime <span className="text-outline">Avventure</span>
          </h1>
          <div className="header-line mx-auto"></div>
        </div>
      </div>
      <div className="row g-4">
        {destinations.map((dest) => (
          <div key={dest.id} className="col-12 col-md-6 col-lg-4">
            <Link
              to={`/destinations/${dest.slug}`}
              className="text-decoration-none"
            >
              <div className="card h-100 border-0 shadow-sm custom-travel-card">
                <div className="position-relative overflow-hidden card-img-wrapper">
                  <img
                    src={
                      dest.cover_image
                        ? `http://localhost:8000/storage/${dest.cover_image}`
                        : "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000"
                    }
                    className="card-img-top"
                    alt={dest.title}
                  />
                  {dest.country && (
                    <span className="badge bg-white text-dark position-absolute top-0 start-0 m-3 shadow-sm py-2 px-3 rounded-pill fw-bold">
                      {dest.country.name}
                    </span>
                  )}
                </div>
                <div className="card-body d-flex flex-column p-4">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <h5 className="card-title fw-bold m-0 text-dark text-capitalize">
                      {dest.title}
                    </h5>
                    <span className="text-muted small fw-bold">
                      {dest.duration ? `${dest.duration} gg` : "--"}
                    </span>
                  </div>

                  <p className="card-text text-muted small flex-grow-1">
                    {dest.description ||
                      "Un'esperienza indimenticabile curata nei minimi dettagli."}
                  </p>
                  <div className="mb-4">
                    {dest.tags?.map((tag) => (
                      <span
                        key={tag.id}
                        className="me-2 small fw-bold"
                        style={{ color: tag.color }}
                      >
                        #{tag.name}
                      </span>
                    ))}
                  </div>
                  <div className="d-flex justify-content-between align-items-center pt-3 border-top mt-auto">
                    <div>
                      <span className="text-muted d-block small">Prezzo</span>
                      <span className="h5 fw-bold text-dark m-0">
                        €{Math.floor(dest.price_person) || "--"}
                      </span>
                    </div>
                    <div className="btn-circle-arrow">
                      <i className="bi bi-arrow-right">→</i>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
