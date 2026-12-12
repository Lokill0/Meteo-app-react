import { useState } from 'react';
import { Navbar, Form, FormControl, Button, Stack, Dropdown } from 'react-bootstrap';

function MyNavbar({
    selectedCity = 'Genova',
    favoriteCities = ['Genova', 'Milano', 'Roma', 'Napoli'],
    onSearch,
    onSelectCity,
    onLoginClick,
    onSelectMenuAction,
}) {
    const [searchInput, setSearchInput] = useState('');

    const now = new Date();
    const monthYear = now.toLocaleDateString('it-IT', {
        month: 'long',
        year: 'numeric',
    });
    const fullDate = now.toLocaleDateString('it-IT', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmed = searchInput.trim();
        if (!trimmed) return;
        onSearch?.(trimmed);
        setSearchInput('');
    };

    const handleMenuClick = (actionKey) => {
        onSelectMenuAction?.(actionKey);
    };

    const activeStyle = {
        backgroundColor: '#E0A96D',
        border: 'none',
        color: '#fff',
    };

    return (
        <Navbar
            expand="lg"
            className="px-4 py-3 align-items-center justify-content-between flex-wrap gap-3 shadow-sm"
            style={{ backgroundColor: '#FDFBF7' }}
        >
            <div className="me-auto" style={{ color: '#212529' }}>
                <h5 className="m-0 fw-bold text-capitalize" style={{ fontSize: '1.2rem', color: '#212529' }}>
                    {monthYear}
                </h5>
                <span className="text-muted text-capitalize" style={{ fontSize: '0.85rem', color: '#6C757D' }}>
                    {fullDate}
                </span>
            </div>

            <Stack direction="horizontal" gap={2} className="flex-wrap align-items-center">
                <Form onSubmit={handleSubmit} className="d-flex">
                    <FormControl
                        type="search"
                        placeholder="Cerca una città..."
                        className="rounded-pill px-3 shadow-sm"
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        style={{ width: '220px' }}
                    />
                </Form>

                <div className="d-flex flex-wrap gap-2">
                    {favoriteCities.map((cityName) => {
                        const isActive =
                            selectedCity?.trim().toLowerCase() === cityName.toLowerCase();

                        return (
                            <Button
                                key={cityName}
                                variant={isActive ? 'warning' : 'light'}
                                className="rounded-pill px-3 shadow-sm"
                                onClick={() => onSelectCity?.(cityName)}
                                style={isActive ? activeStyle : {}}
                            >
                                {cityName}
                            </Button>
                        );
                    })}
                </div>

                <Button
                    variant="outline-dark"
                    className="rounded-pill px-3 shadow-sm"
                    onClick={() => onLoginClick?.()}
                >
                    Login
                </Button>

                <Dropdown align="end">
                    <Dropdown.Toggle
                        variant="light"
                        id="navbar-hamburger-menu"
                        className="rounded-pill px-3 shadow-sm d-flex align-items-center"
                    >
                        <span aria-hidden="true" style={{ fontSize: '1.1rem', lineHeight: 1 }}>
                            &#9776;
                        </span>
                        <span className="visually-hidden">Apri menu</span>
                    </Dropdown.Toggle>

                    <Dropdown.Menu className="shadow-sm border-0 mt-2">
                        <Dropdown.Item onClick={() => handleMenuClick('favorites')}>
                            Gestisci preferiti
                        </Dropdown.Item>
                        <Dropdown.Item onClick={() => handleMenuClick('default-2')}>
                            Opzione default 2
                        </Dropdown.Item>
                        <Dropdown.Item onClick={() => handleMenuClick('default-3')}>
                            Opzione default 3
                        </Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown>
            </Stack>
        </Navbar>
    );
}

export default MyNavbar;