
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ShieldCheck, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
        { name: "Verify Certificate", path: "/verify" },
        { name: "Contact", path: "/contact" }
    ];

    return (
        <header className="main-navbar">
            <div className="navbar-shine-line"></div>

            <div className="navbar-container">

                {/* Logo */}
                <Link to="/" className="navbar-brand" onClick={closeMenu}>
                    <div className="navbar-logo">
                        <img src="/logo.png" alt="The Net Rider Logo" />
                    </div>

                    <div className="navbar-brand-text">
                        <h2>THE NET RIDER</h2>
                        <span>LEARN • BUILD • GROW</span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === "/"}
                            onClick={closeMenu}
                            className={({ isActive }) =>
                                isActive ? "nav-link active-link" : "nav-link"
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}

                   
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="navbar-menu-btn"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X size={25} /> : <Menu size={25} />}
                </button>

            </div>
        </header>
    );
}

export default Navbar;
