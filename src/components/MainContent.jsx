import MetricsGrid from './MetricsGrid';
import TemperatureChart from './TemperatureChart';

export default function MainContent({ weather, forecastData }) {
    return (
        <main className="p-4">
            <section className="mb-4">
                <MetricsGrid weather={weather} />
            </section>

            <section>
                <TemperatureChart data={forecastData} />
            </section>
        </main>
    );
}