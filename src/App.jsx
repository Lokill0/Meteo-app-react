import React, { useState, useEffect, useCallback } from 'react';
import { Container, Row, Col, Alert, Modal, Button, Form } from 'react-bootstrap';
import { BrowserRouter, Routes, Route, useParams, Navigate, useNavigate } from 'react-router-dom';
import MyNavbar from './components/MyNavbar';
import MainContent from './components/MainContent';
import SidebarWeather from './components/SidebarWeather';
import { getWeather, getForecast } from './utils/api';

const DEFAULT_FAVORITE_CITIES = ['Genova', 'Milano', 'Roma', 'Napoli'];

const AVAILABLE_CITIES = [
  'Genova', 'Milano', 'Roma', 'Napoli', 'Torino',
  'Bologna', 'Firenze', 'Venezia', 'Palermo', 'Bari',
];

const isValidCityName = (name) => {
  if (!name) return false;
  const safeRegex = /^[a-zA-ZÀ-ÖØ-öø-ÿ\s-]+$/;
  return safeRegex.test(name.trim());
};

export default function App() {
  const [weather, setWeather] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [error, setError] = useState(null);

  const fetchWeatherByCity = useCallback((targetCity) => {
    const cleanCity = targetCity?.trim();

    if (!isValidCityName(cleanCity)) {
      setError('Parametro URL non valido. Inserisci il nome corretto di una città.');
      return;
    }

    setError(null);

    getWeather(cleanCity)
      .then((data) => {
        if (data?.cod && Number(data.cod) !== 200) {
          throw new Error(data.message || 'Città non trovata.');
        }
        setWeather(data);
      })
      .catch((err) => {
        console.error('Errore meteo:', err);
        setError('Impossibile caricare i dati meteo. Verifica il nome della città.');
      });

    getForecast(cleanCity)
      .then((data) => {
        if (!data?.list) return;

        const formatted = data.list.slice(0, 8).map((item) => ({
          time: item.dt_txt.slice(11, 16),
          temp: Math.round(item.main.temp),
        }));

        setForecastData(formatted);
      })
      .catch((err) => console.error('Errore previsioni:', err));
  }, []);

  return (
    <BrowserRouter>
      <AppContent
        weather={weather}
        forecastData={forecastData}
        error={error}
        setError={setError}
        fetchWeatherByCity={fetchWeatherByCity}
      />
    </BrowserRouter>
  );
}

function AppContent({
  weather,
  forecastData,
  error,
  setError,
  fetchWeatherByCity,
}) {
  const navigate = useNavigate();
  const [selectedCity, setSelectedCity] = useState('Roma');
  const [favoriteCities, setFavoriteCities] = useState(DEFAULT_FAVORITE_CITIES);

  const [showFavoritesModal, setShowFavoritesModal] = useState(false);
  const [draftFavorites, setDraftFavorites] = useState(DEFAULT_FAVORITE_CITIES);
  const [modalError, setModalError] = useState('');

  const handleCitySelect = (newCity) => {
    const clean = newCity.trim();
    if (!isValidCityName(clean)) return;

    setSelectedCity(clean);
    fetchWeatherByCity(clean);
    navigate(`/${encodeURIComponent(clean)}`);
  };

  const isFavorite = favoriteCities.some(
    (c) => c.toLowerCase() === selectedCity.toLowerCase()
  );

  const handleToggleFavorite = () => {
    const currentName = selectedCity;
    const isAlreadyFav = favoriteCities.some(
      (c) => c.toLowerCase() === currentName.toLowerCase()
    );

    if (isAlreadyFav) {
      setFavoriteCities((prev) =>
        prev.filter((c) => c.toLowerCase() !== currentName.toLowerCase())
      );
    } else {
      if (favoriteCities.length >= 4) {
        setModalError('È possibile salvare al massimo 4 città preferite.');
        setShowFavoritesModal(true);
        return;
      }
      setFavoriteCities((prev) => [...prev, currentName]);
    }
  };

  const handleOpenFavoritesModal = () => {
    setDraftFavorites(favoriteCities);
    setModalError('');
    setShowFavoritesModal(true);
  };

  const handleCloseFavoritesModal = () => {
    setShowFavoritesModal(false);
    setModalError('');
  };

  const handleToggleDraftCity = (cityName) => {
    setModalError('');
    setDraftFavorites((prev) => {
      if (prev.some((c) => c.toLowerCase() === cityName.toLowerCase())) {
        return prev.filter((c) => c.toLowerCase() !== cityName.toLowerCase());
      }
      if (prev.length >= 4) {
        setModalError('Puoi selezionare al massimo 4 città preferite.');
        return prev;
      }
      return [...prev, cityName];
    });
  };

  const handleConfirmFavorites = () => {
    if (draftFavorites.length === 0) {
      setModalError('Seleziona almeno una città preferita.');
      return;
    }

    setFavoriteCities(draftFavorites);
    setShowFavoritesModal(false);
    setModalError('');

    const currentIsFavorite = draftFavorites.some(
      (c) => c.toLowerCase() === selectedCity.toLowerCase()
    );
    if (!currentIsFavorite) {
      handleCitySelect(draftFavorites[0]);
    }
  };

  const handleMenuAction = (actionKey) => {
    if (actionKey === 'favorites') {
      handleOpenFavoritesModal();
    }
  };

  const getThemeConfig = () => {
    if (!weather?.weather?.[0]) {
      return {
        bg: '#FDFBF7',
        text: '#2A2A2A',
      };
    }

    const { main, temp } = weather.weather[0];
    const condition = main.toLowerCase();

    if (
      condition.includes('cloud') ||
      condition.includes('rain') ||
      condition.includes('drizzle') ||
      condition.includes('thunderstorm') ||
      condition.includes('mist') ||
      condition.includes('fog')
    ) {
      return {
        bg: '#64748B',
        text: '#FFFFFF',
      };
    }

    if (temp < 0) {
      return {
        bg: '#E0F2FE',
        text: '#0C4A6E',
      };
    }

    return {
      bg: '#FFFBEB',
      text: '#1E293B',
    };
  };

  const theme = getThemeConfig();

  return (
    <div
      style={{
        backgroundColor: theme.bg,
        color: theme.text,
        minHeight: '100vh',
        transition: 'background-color 0.5s ease, color 0.5s ease',
      }}
    >
      <Routes>
        <Route path="/" element={<Navigate to="/Roma" replace />} />
        <Route
          path="/:city"
          element={
            <CityParamsWrapper
              fetchWeatherByCity={fetchWeatherByCity}
              setSelectedCity={setSelectedCity}
            />
          }
        />
      </Routes>

      <MyNavbar
        selectedCity={selectedCity}
        favoriteCities={favoriteCities}
        onSelectCity={handleCitySelect}
        onSearch={handleCitySelect}
        onSelectMenuAction={handleMenuAction}
        textColor={theme.text}
      />

      <Container fluid className="mt-4 px-3">
        <div className="d-flex align-items-center mb-4 gap-3">
          <h2 className="m-0 fw-bold text-capitalize" style={{ color: theme.text }}>
            {selectedCity}
          </h2>
          <Button
            variant="link"
            onClick={handleToggleFavorite}
            className="p-0 text-decoration-none border-0 d-flex align-items-center justify-content-center"
            title={isFavorite ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
            style={{ fontSize: '1.75rem', lineHeight: 1, color: isFavorite ? '#FFCA28' : theme.text }}
          >
            {isFavorite ? '★' : '☆'}
          </Button>
        </div>

        {error && (
          <Alert variant="danger" onClose={() => setError(null)} dismissible className="mb-4">
            {error}
          </Alert>
        )}

        <Row>
          <Col md={8}>
            <MainContent weather={weather} forecastData={forecastData} />
          </Col>
          <Col md={4}>
            <SidebarWeather weather={weather} selectedCity={selectedCity} />
          </Col>
        </Row>
      </Container>

      <Modal show={showFavoritesModal} onHide={handleCloseFavoritesModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Gestisci città preferite ({draftFavorites.length}/4)</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="text-muted small mb-3">
            Seleziona fino a 4 città da mostrare nei pulsanti della barra.
          </p>

          {modalError && (
            <Alert variant="warning" className="py-2 small">
              {modalError}
            </Alert>
          )}

          <div className="d-flex flex-column gap-2">
            {AVAILABLE_CITIES.map((cityName) => {
              const checked = draftFavorites.some(
                (c) => c.toLowerCase() === cityName.toLowerCase()
              );
              return (
                <Form.Check
                  key={cityName}
                  type="checkbox"
                  id={`fav-city-${cityName}`}
                  label={cityName}
                  checked={checked}
                  onChange={() => handleToggleDraftCity(cityName)}
                />
              );
            })}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseFavoritesModal}>
            Chiudi
          </Button>
          <Button
            variant="primary"
            onClick={handleConfirmFavorites}
            style={{ backgroundColor: '#E0A96D', border: 'none' }}
          >
            Conferma
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

function CityParamsWrapper({ fetchWeatherByCity, setSelectedCity }) {
  const { city } = useParams();

  useEffect(() => {
    if (city) {
      if (!isValidCityName(city)) {
        return;
      }
      setSelectedCity(city);
      fetchWeatherByCity(city);
    }
  }, [city, fetchWeatherByCity, setSelectedCity]);

  return null;
}