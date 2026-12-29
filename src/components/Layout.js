// src/components/Layout.js - Fixed for Next.js 15
import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Image from 'next/image';

const NAV_ITEMS = [
    { href: '/', label: 'Home', isActive: (pathname) => pathname === '/' },
    { href: '/live-data', label: 'Live Creek Data', isActive: (pathname) => pathname === '/live-data' },
    { href: '/chatbot', label: 'Chatbot', isActive: (pathname) => pathname === '/chatbot' },
    { href: '/team', label: 'Team', isActive: (pathname) => pathname === '/team' },
    { href: '/research', label: 'Research', isActive: (pathname) => pathname.startsWith('/research') },
];

const Layout = ({ children, title = 'LEWAS Lab Data' }) => {
    const router = useRouter();
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        setMenuOpen(false);
    }, [router.pathname]);

    useEffect(() => {
        const onResize = () => {
            if (window.innerWidth > 768) {
                setMenuOpen(false);
            }
        };
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    return (
        <>
            <Head>
                <title>{title}</title>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;500;600&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&display=swap"
                    rel="stylesheet"
                />
            </Head>
            <div className="container">
                <header>
                    <div className="nav-bar">
                        <Link href="/" className="brand" aria-label="LEWAS Lab home">
                            <span className="logo-wrap">
                                <Image
                                    src="/images/logo.png"
                                    alt="LEWAS Lab Logo"
                                    width={540}
                                    height={144}
                                    priority
                                />
                            </span>
                            <span className="brand-copy">
                                <span className="brand-name">LEWAS Lab</span>
                                <span className="brand-meta">Virginia Tech</span>
                            </span>
                        </Link>

                        <button
                            type="button"
                            className={`menu-toggle ${menuOpen ? 'open' : ''}`}
                            aria-expanded={menuOpen}
                            aria-controls="site-nav"
                            onClick={() => setMenuOpen((open) => !open)}
                        >
                            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
                            <span className="menu-line" />
                            <span className="menu-line" />
                            <span className="menu-line" />
                        </button>

                        <nav id="site-nav" className={menuOpen ? 'open' : ''} aria-label="Primary">
                            <div className="nav-links">
                                {NAV_ITEMS.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`nav-link ${item.isActive(router.pathname) ? 'active' : ''}`}
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </div>
                        </nav>
                    </div>
                </header>
                <main>{children}</main>
                <footer>
                    <p>LEWAS Lab Environmental Monitoring</p>
                </footer>
            </div>

            <style jsx>{`
                .container {
                    min-height: 100vh;
                    display: flex;
                    flex-direction: column;
                    font-family: "Franklin Gothic", Arial, sans-serif;
                }

                header {
                    position: sticky;
                    top: 0;
                    z-index: 40;
                    background: rgba(250, 249, 246, 0.92);
                    border-bottom: 1px solid #e4e1db;
                    backdrop-filter: saturate(140%) blur(12px);
                }

                .nav-bar {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 1.5rem;
                    max-width: 1180px;
                    margin: 0 auto;
                    padding: 0.85rem 1.75rem;
                }

                .brand {
                    display: flex;
                    align-items: center;
                    gap: 0.85rem;
                    min-width: 0;
                    text-decoration: none;
                    color: inherit;
                }

                .logo-wrap {
                    display: flex;
                    align-items: center;
                    flex-shrink: 0;
                    height: 42px;
                }

                .logo-wrap :global(img) {
                    width: auto !important;
                    height: 42px !important;
                    object-fit: contain;
                }

                .brand-copy {
                    display: flex;
                    flex-direction: column;
                    gap: 0.08rem;
                    min-width: 0;
                    line-height: 1.15;
                }

                .brand-name {
                    font-family: "Source Serif 4", Georgia, "Times New Roman", serif;
                    font-size: 1.12rem;
                    font-weight: 600;
                    letter-spacing: -0.02em;
                    color: #1c1917;
                }

                .brand-meta {
                    font-family: "Source Sans 3", "Franklin Gothic", Arial, sans-serif;
                    font-size: 0.68rem;
                    font-weight: 500;
                    letter-spacing: 0.12em;
                    text-transform: uppercase;
                    color: #6b645c;
                }

                nav {
                    display: flex;
                    align-items: center;
                }

                .nav-links {
                    display: flex;
                    align-items: center;
                    gap: 0.15rem;
                }

                .nav-links :global(a) {
                    font-family: "Source Sans 3", "Franklin Gothic", Arial, sans-serif;
                    font-size: 0.92rem;
                    font-weight: 500;
                    letter-spacing: 0.01em;
                    color: #44403c;
                    text-decoration: none;
                    padding: 0.45rem 0.72rem;
                    border-radius: 0;
                    border: none;
                    border-bottom: 2px solid transparent;
                    background: transparent;
                    transition: color 0.18s ease, border-color 0.18s ease;
                }

                .nav-links :global(a:hover) {
                    color: #1a4d4a;
                    background: transparent;
                }

                .nav-links :global(a.active) {
                    color: #143c3a;
                    background: transparent;
                    border-bottom-color: #2a6f6b;
                }

                .menu-toggle {
                    display: none;
                    position: relative;
                    width: 42px;
                    height: 42px;
                    padding: 0;
                    border: 1px solid #ddd8d0;
                    border-radius: 8px;
                    background: #fff;
                    cursor: pointer;
                }

                .menu-line {
                    position: absolute;
                    left: 11px;
                    right: 11px;
                    height: 1.5px;
                    background: #1c1917;
                    transition: transform 0.2s ease, opacity 0.2s ease, top 0.2s ease;
                }

                .menu-line:nth-child(2) { top: 14px; }
                .menu-line:nth-child(3) { top: 20px; }
                .menu-line:nth-child(4) { top: 26px; }

                .menu-toggle.open .menu-line:nth-child(2) {
                    top: 20px;
                    transform: rotate(45deg);
                }

                .menu-toggle.open .menu-line:nth-child(3) {
                    opacity: 0;
                }

                .menu-toggle.open .menu-line:nth-child(4) {
                    top: 20px;
                    transform: rotate(-45deg);
                }

                .sr-only {
                    position: absolute;
                    width: 1px;
                    height: 1px;
                    padding: 0;
                    margin: -1px;
                    overflow: hidden;
                    clip: rect(0, 0, 0, 0);
                    white-space: nowrap;
                    border: 0;
                }

                main {
                    flex: 1;
                    padding: 0;
                }

                footer {
                    background: #f8f9fa;
                    border-top: 1px solid #dee2e6;
                    padding: 1rem;
                    text-align: center;
                    margin-top: auto;
                }

                footer p {
                    margin: 0;
                    color: #666;
                }

                @media (max-width: 768px) {
                    .nav-bar {
                        flex-wrap: wrap;
                        padding: 0.75rem 1rem;
                    }

                    .brand-copy {
                        display: none;
                    }

                    .menu-toggle {
                        display: block;
                    }

                    nav {
                        display: none;
                        width: 100%;
                        padding: 0.35rem 0 0.6rem;
                    }

                    nav.open {
                        display: block;
                    }

                    .nav-links {
                        flex-direction: column;
                        align-items: stretch;
                        gap: 0.15rem;
                    }

                    .nav-links :global(a) {
                        padding: 0.7rem 0.2rem;
                        border-bottom: 1px solid #eeeae4;
                    }

                    .nav-links :global(a.active) {
                        border-bottom-color: #2a6f6b;
                    }

                    main {
                        padding: 1rem;
                    }
                }
            `}</style>
        </>
    );
};

export default Layout;
