import React from 'react';
import {
    Container,
    Row,
    Col,
    Button,
    Input,
    InputGroup,
    InputGroupText,
    Navbar,
    NavbarBrand,
    Nav,
    NavItem,
    NavLink,
} from 'reactstrap';
import LogoImage from './LogoImage';

const UnderConstructionPage = () => {
    return (
        <>
            <style>
                {`
          :root {
            --color-primary: #5a3e36;
            --color-secondary: #b38b6d;
            --color-accent: #d4af7f;
            --color-text-primary: #222222;
            --color-text-secondary: #6b7280;
            --border-radius: 0.75rem;
          }
          body, html, #root {
            margin: 0;
            padding: 0;
            height: 100%;
            font-family: 'Poppins', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen,
              Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
            background-color: #ffffff;
            color: var(--color-text-primary);
          }
          .navbar-custom {
            background-color: transparent;
            padding: 1rem 2rem;
            box-shadow: none;
            position: sticky;
            top: 0;
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: space-between;
          }
          .navbar-custom .navbar-brand {
            font-weight: 700;
            font-size: 1.5rem;
            color: var(--color-primary);
            letter-spacing: 0.05em;
            user-select: none;
            cursor: default;
          }
          .navbar-custom .nav-link {
            color: var(--color-secondary);
            font-weight: 600;
            margin-left: 1.5rem;
            transition: color 0.3s ease;
          }
          .navbar-custom .nav-link:hover {
            color: var(--color-accent);
          }
          .hero-section {
            height: 100vh;
            padding: 4rem 1.5rem;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            max-width: 800px;
            margin: 0 auto;
          }
          .hero-title {
            font-size: 3.5rem;
            font-weight: 800;
            color: var(--color-primary);
            margin-bottom: 1rem;
            line-height: 1.1;
            letter-spacing: 0.05em;
            user-select: none;
            transition: color 0.3s ease;
          }
          .hero-subtitle {
            font-size: 1.25rem;
            color: var(--color-text-secondary);
            margin-bottom: 3rem;
            max-width: 700px;
            line-height: 1.5;
            user-select: none;
          }
          .email-input-group {
            max-width: 420px;
            margin: 0 auto;
          }
          .email-input {
            border-radius: var(--border-radius) 0 0 var(--border-radius);
            border: 1.5px solid var(--color-secondary);
            font-size: 1rem;
            padding: 0.75rem 1rem;
            transition: border-color 0.3s ease;
          }
          .email-input:focus {
            outline: none;
            border-color: var(--color-primary);
            box-shadow: 0 0 8px rgba(90, 62, 54, 0.5);
          }
          .email-button {
            border-radius: 0 var(--border-radius) var(--border-radius) 0;
            background-color: var(--color-primary);
            border: none;
            color: white;
            font-weight: 700;
            font-size: 1rem;
            padding: 0.75rem 1.5rem;
            cursor: pointer;
            transition: background-color 0.3s ease, transform 0.25s cubic-bezier(0.15, 1.05, 0.35, 1.1);
          }
          .email-button:hover,
          .email-button:focus {
            background-color: var(--color-accent);
            outline: none;
            transform: scale(1.05);
          }
          .footer-note {
            margin-top: 4rem;
            font-size: 0.9rem;
            color: var(--color-text-secondary);
            user-select: none;
          }
          @media (max-width: 576px) {
            .hero-title {
              font-size: 2.5rem;
            }
            .hero-subtitle {
              font-size: 1rem;
            }
            .email-input-group {
              width: 100%;
              padding: 0 1rem;
            }
          }
        `}
            </style>

            <div style={{ overflow: "hidden" }}>
             

                <Container className="hero-section" role="main" aria-labelledby="hero-title">
                    <div className="brand-logo">
                        <LogoImage  logo={"Mesmerizing-Silver-Final-Logo.png"} />
                    </div>
                    <h3 className="hero-title" id="hero-title" tabIndex={-1}>
                        Under Construction
                    </h3>
                    <p className="hero-subtitle">
                        We're crafting something beautiful for you. Stay tuned for the grand unveiling of our luxury jewelry collection.
                    </p>


                    <p className="footer-note" aria-live="polite">
                        &copy; {new Date().getFullYear()} Mesmerizing Silver. All rights reserved.
                    </p>
                </Container>
            </div>
        </>
    );
};

export default UnderConstructionPage;

