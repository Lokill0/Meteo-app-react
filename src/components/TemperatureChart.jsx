import { Card } from 'react-bootstrap';
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
} from 'recharts';

export default function TemperatureChart({ data = [] }) {
    return (
        <Card className="shadow-sm border-0">
            <Card.Body>
                <Card.Title className="mb-3">Andamento temperature</Card.Title>
                <div style={{ width: '100%', height: '220px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={data}
                            margin={{ top: 10, right: 20, left: -10, bottom: 0 }}
                        >
                            <defs>
                                <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#0d6efd" stopOpacity={0.7} />
                                    <stop offset="95%" stopColor="#0d6efd" stopOpacity={0.05} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="time" />
                            <YAxis unit="°C" />
                            <Tooltip formatter={(value) => [`${value}°C`, 'Temperatura']} />
                            <Area
                                type="monotone"
                                dataKey="temp"
                                stroke="#0d6efd"
                                fill="url(#colorTemp)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </Card.Body>
        </Card>
    );
}