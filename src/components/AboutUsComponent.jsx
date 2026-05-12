import React from "react";

const AboutUsComponent = () => {

    return (
        <div>

            <div className="d-flex flex-column justify-content-center align-items-center vh-100 px-3">

                <h2 className="text-primary fw-bold">
                    WELCOME
                </h2>

                {/* REAL IMAGE FROM INTERNET */}
                <img
                    src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000&auto=format&fit=crop"
                    alt="about us"
                    className="img-fluid rounded shadow mt-3"
                    width="350"
                />

                <p className="text-center text-dark mt-3" style={{ maxWidth: "600px" }}>

                    Welcome to our store! We are dedicated to providing the best products and service.
                    Our team is passionate about what we do and we strive to exceed your expectations.
                    Thank you for choosing us, and we look forward to serving you!

                </p>

            </div>

        </div>
    );
};

export default AboutUsComponent;