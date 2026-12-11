
import "./Loader.css";

function Loader({ text = "Verifying your certificate..." }) {
    return (
        <div className="nr-loader-overlay">

            <div className="nr-loader-glow"></div>

            <div className="nr-loader-content">

                {/* Logo */}
                <div className="nr-loader-logo-wrapper">
                    <div className="nr-loader-ring"></div>

                    <div className="nr-loader-logo">
                        <img
                            src="/logo.png"
                            alt="The Net Rider Logo"
                        />
                    </div>
                </div>

                {/* Brand */}
                <h3>THE NET RIDER</h3>

                <div className="nr-loader-brand-line"></div>

                {/* Loading Text */}
                <p>{text}</p>

                {/* Loading Animation */}
                <div className="nr-loader-progress">
                    <span></span>
                </div>

                <div className="nr-loader-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <small>SECURE CERTIFICATE VERIFICATION</small>

            </div>
        </div>
    );
}

export default Loader;
