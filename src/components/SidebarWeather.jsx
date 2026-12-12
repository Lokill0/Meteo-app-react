import { Card } from 'react-bootstrap';

function formatWindKmh(speedMs) {
    if (typeof speedMs !== 'number' || Number.isNaN(speedMs)) return '—';
    return `${Math.round(speedMs * 3.6)} km/h`;
}

function formatHumidity(humidity) {
    if (typeof humidity !== 'number' || Number.isNaN(humidity)) return '—';
    return `${Math.round(humidity)}%`;
}

function formatTemp(temp) {
    if (typeof temp !== 'number' || Number.isNaN(temp)) return '—';
    return `${Math.round(temp)}°C`;
}

function getDynamicWeatherBadge(weather) {
    const main = weather?.weather?.[0]?.main?.toLowerCase() ?? '';
    const iconCode = weather?.weather?.[0]?.icon ?? '';
    const isNight = iconCode.endsWith('n');

    if (main.includes('clear')) {
        return {
            emoji: isNight ? '🌙' : '☀️',
            label: isNight ? 'Sereno (notte)' : 'Soleggiato',
            tintBg: isNight
                ? 'rgba(30, 41, 59, 0.55)'
                : 'rgba(255, 248, 231, 0.85)',
            tintBorder: isNight
                ? 'rgba(148, 163, 184, 0.25)'
                : 'rgba(245, 158, 11, 0.25)',
        };
    }

    if (main.includes('cloud')) {
        return {
            emoji: '☁️',
            label: 'Nuvoloso',
            tintBg: 'rgba(241, 245, 249, 0.85)',
            tintBorder: 'rgba(148, 163, 184, 0.30)',
        };
    }

    if (main.includes('rain') || main.includes('drizzle')) {
        return {
            emoji: '🌧️',
            label: 'Pioggia',
            tintBg: 'rgba(224, 242, 254, 0.85)',
            tintBorder: 'rgba(56, 189, 248, 0.30)',
        };
    }

    if (main.includes('thunder')) {
        return {
            emoji: '⛈️',
            label: 'Temporale',
            tintBg: 'rgba(226, 232, 240, 0.9)',
            tintBorder: 'rgba(100, 116, 139, 0.35)',
        };
    }

    if (main.includes('snow')) {
        return {
            emoji: '❄️',
            label: 'Neve',
            tintBg: 'rgba(240, 249, 255, 0.9)',
            tintBorder: 'rgba(125, 211, 252, 0.35)',
        };
    }

    return {
        emoji: isNight ? '🌥️' : '⛅',
        label: weather?.weather?.[0]?.description ?? 'Meteo',
        tintBg: 'rgba(248, 250, 252, 0.85)',
        tintBorder: 'rgba(148, 163, 184, 0.25)',
    };
}

export default function SidebarWeather({ weather, theme }) {
    const badge = getDynamicWeatherBadge(weather);

    // Se passi un oggetto `theme` (es. { bg, text, cardBg, border }), lo usiamo con fallback
    const containerStyle = {
        backgroundColor: theme?.sidebarBg ?? theme?.bg ?? 'transparent',
        color: theme?.text ?? 'inherit',
        transition: 'background-color 0.25s ease, color 0.25s ease',
    };

    const mainCardStyle = {
        backgroundColor: theme?.cardBg ?? 'rgba(255, 255, 255, 0.65)',
        color: theme?.text ?? 'inherit',
        border: `1px solid ${theme?.border ?? 'rgba(0, 0, 0, 0.08)'}`,
        borderRadius: '16px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease',
    };

    const metricCardStyle = {
        backgroundColor: badge.tintBg,
        border: `1px solid ${badge.tintBorder}`,
        borderRadius: '14px',
        padding: '12px 14px',
        color: theme?.text ?? '#1e293b',
        transition: 'background-color 0.25s ease, border-color 0.25s ease',
    };

    const cityName = weather?.name ?? '';
    const countryCode = weather?.sys?.country ?? '';
    const description = weather?.weather?.[0]?.description ?? '';

    return (
        <aside className="p-3 p-md-4 h-100" style={containerStyle}>
            <Card className="shadow-sm" style={mainCardStyle}>
                {/* Emoji/icona decorativa grande in stile sfondo a destra */}
                <div
                    aria-hidden="true"
                    style={{
                        position: 'absolute',
                        right: '-10px',
                        top: '28px',
                        fontSize: '5.5rem',
                        opacity: 0.16,
                        pointerEvents: 'none',
                        userSelect: 'none',
                        lineHeight: 1,
                    }}
                >
                    {badge.emoji}
                </div>

                <Card.Body className="p-4 position-relative">
                    <div className="d-flex align-items-start justify-content-between gap-2 mb-3">
                        <div>
                            <div className="small text-muted">Località</div>
                            <h2 className="fs-4 fw-semibold mb-0">{cityName}</h2>
                            {countryCode && (
                                <div className="small text-muted">{countryCode}</div>
                            )}
                        </div>
                        <span
                            className="fs-3"
                            title={badge.label}
                            style={{ lineHeight: 1 }}
                        >
                            {badge.emoji}
                        </span>
                    </div>

                    <div className="mb-4">
                        <div className="display-5 fw-bold" style={{ lineHeight: 1.1 }}>
                            {formatTemp(weather?.main?.temp)}
                        </div>
                        <div className="text-capitalize text-muted mt-1">
                            {description}
                        </div>
                    </div>

                    <div className="d-flex flex-column gap-2">
                        <div
                            className="d-flex align-items-center justify-content-between"
                            style={metricCardStyle}
                        >
                            <div className="d-flex align-items-center gap-2">
                                <span className="fs-5" aria-hidden="true">💧</span>
                                <span className="small fw-medium">Umidità</span>
                            </div>
                            <span className="fw-semibold">
                                {formatHumidity(weather?.main?.humidity)}
                            </span>
                        </div>

                        <div
                            className="d-flex align-items-center justify-content-between"
                            style={metricCardStyle}
                        >
                            <div className="d-flex align-items-center gap-2">
                                <span className="fs-5" aria-hidden="true">🌬️</span>
                                <span className="small fw-medium">Vento</span>
                            </div>
                            <span className="fw-semibold">
                                {formatWindKmh(weather?.wind?.speed)}
                            </span>
                        </div>
                    </div>
                </Card.Body>
            </Card>
        </aside>
    );
}