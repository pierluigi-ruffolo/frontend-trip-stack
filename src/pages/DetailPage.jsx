import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function DetailPage() {
  const { slug } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [destination, setDestination] = useState({});

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8000/api/destinations/${slug}`,
        );
        setDestination(response.data.destination);
      } catch (error) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchDestination();
  }, [slug]);

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-danger" role="status"></div>
      </div>
    );

  if (error)
    return (
      <div className="container py-5 text-center">
        <h1>Errore: Destinazione non trovata</h1>
      </div>
    );

  return (
    <div className="detail-wrapper">
      {/* Immagine Hero */}
      <div className="detail-hero-section">
        <img
          src={
            destination.cover_image
              ? `http://localhost:8000/storage/${destination.cover_image}`
              : "https://images.unsplash.com/photo-1503220317375-aaad61436b1b"
          }
          alt={destination.title}
          className="hero-img"
        />
      </div>

      <div className="container detail-content-container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            {/* Pannello Informativo Sospeso (Floating Info Box) */}
            <div className="info-floating-card shadow-lg p-4 mb-5">
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h1 className="fw-black text-capitalize mb-2">
                    {destination.title}
                  </h1>
                  <div className="d-flex gap-3 flex-wrap">
                    {destination.country && (
                      <span className="badge-info-item">
                        📍 {destination.country.name}
                      </span>
                    )}
                    <span className="badge-info-item">
                      ⏱️ {destination.duration} Giorni
                    </span>
                    <span className="badge-info-item fw-bold text-danger">
                      € {Math.floor(destination.price_person)} / pers.
                    </span>
                  </div>
                </div>
                <div className="col-md-4 text-md-end mt-3 mt-md-0">
                  {/* Tag visualizzati qui nel pannello */}
                  <div className="d-flex flex-wrap justify-content-md-end gap-2">
                    {destination.tags?.map((tag) => (
                      <span
                        key={tag.id}
                        className="badge rounded-pill"
                        style={{
                          backgroundColor: `${tag.color}20`,
                          color: tag.color,
                          border: `1px solid ${tag.color}`,
                        }}
                      >
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Descrizione */}
            <div className="description-section py-4">
              <h3 className="fw-bold mb-4 border-bottom pb-2">Descrizione</h3>
              <div className="description-text">
                {destination.description ||
                  "Nessuna descrizione dettagliata disponibile."}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
