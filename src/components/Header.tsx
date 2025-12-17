import logo from "../assets/logo_soundInfluencers.svg";

export const Header = () => {
    return (
        <header
            style={{
                width: "100%",
                height: 83,
                display: "flex",
                alignItems: "center",
                padding: "0 108px",
                borderBottom: "1px solid rgba(255,255,255,0.45)",
            }}
        >
            <div
            style={{
                width: 186,
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                padding: "12px 18px",
                gap: 12,
                borderRadius: 8,
                background: "rgba(255,255,255,0.55)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                border: "2px solid #FFFFFF",
                boxShadow: "0 10px 30px rgba(31, 60, 100, 0.12)",
            }}
        >
            <img
                src={logo}
                alt="Logo_SoundInfluencers"
                style={{
                    height: 15,
                    width: "auto",
                    display: "block",
                }}
            />
            <span
                style={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: "#202934",
                    letterSpacing: "0.3px",
                    lineHeight: "11px",
                    display: "block",
                    whiteSpace: "nowrap",
                }}
            >
                    SoundInfluencers
                </span>
        </div>
        </header>
    );
};
