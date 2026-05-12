function NavBarComponent() {
    return (
        <nav style={{ padding: '12px 24px', backgroundColor: '#20232a', color: '#ffffff' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
                <h1 style={{ margin: 0, fontSize: '1.2rem' }}>SARAFINA DRESSINGS</h1>
                <ul style={{ listStyle: 'none', display: 'flex', gap: '16px', margin: 0, padding: 0 }}>
                    <li>

                        <li>
                            <a href="/" style={{ color: "#ffffff", textDecorationColor: "rgba(24, 190, 38, 0.4)" }}>
                                Home
                            </a>

                        </li>
                        <li>
                            <a href="/home" className="text-light">
                            </a>
                        </li>
                    </li>
                    <li>
                        <a href="/signup" style={{ color: '#ffffff', textDecoration: 'none' }}>
                            Sign Up
                        </a>
                    </li>
                    <li>
                        <a href="/signin" style={{ color: '#ffffff', textDecoration: 'none' }}>
                            Sign In
                        </a>
                    </li>
                    <li>
                        <a href="/addproduct" style={{ color: '#ffffff', textDecoration: 'none' }}>
                            Add Product
                        </a>
                    </li>
                    <li>
                        <a href="/AboutUs" style={{ color: '#ffffff', textDecoration: 'none' }}>
                            About Us
                        </a>
                    </li>
                    <li>
                        <a href="/makepayment" style={{ color: '#ffffff', textDecoration: 'none' }}>
                            Make Payment
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

export default NavBarComponent;
