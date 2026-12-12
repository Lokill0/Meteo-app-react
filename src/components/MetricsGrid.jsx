import { Row, Col, Card } from 'react-bootstrap';

export default function MetricsGrid({ weather }) {
    const tempC =
        weather?.main?.temp !== undefined ? Math.round(weather.main.temp) : '--';
    const humidity = weather?.main?.humidity ?? '--';
    const windKmh =
        weather?.wind?.speed !== undefined
            ? Math.round(weather.wind.speed * 3.6)
            : '--';
    const rainChance = '--';

    const metrics = [
        { label: 'Vento', value: windKmh === '--' ? '--' : `${windKmh} km/h` },
        {
            label: 'Probabilità di pioggia',
            value: rainChance === '--' ? '--' : `${rainChance}%`,
        },
        { label: 'Temperatura', value: tempC === '--' ? '--' : `${tempC}°C` },
        { label: 'Umidità', value: humidity === '--' ? '--' : `${humidity}%` },
    ];

    return (
        <Row xs={1} sm={2} className="g-3">
            {metrics.map((item) => (
                <Col key={item.label}>
                    <Card className="h-100 shadow-sm border-0">
                        <Card.Body>
                            <Card.Subtitle className="text-muted mb-2">
                                {item.label}
                            </Card.Subtitle>
                            <Card.Title className="fs-4 mb-0">{item.value}</Card.Title>
                        </Card.Body>
                    </Card>
                </Col>
            ))}
        </Row>
    );
}