import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../components/styles.css";

function About() {
    const location = useLocation();
    const navigate = useNavigate();
    const [message, setMessage] = useState("");

    // On page load
    useEffect(() => {
        alert(localStorage.getItem("msg"));
    }, []);

    // Button navigation
    const handleBtnclick = (path) => {
        navigate(path, { state: { course: message } });
    };

    // User choice navigation
    const handleUserChoice = () => {
        const choice = message.toLowerCase().trim();

        if (choice === "main") {
            navigate("/", { state: { course: message } });
        }
        else if (choice === "home") {
            navigate("/home", { state: { course: message } });
        }
        else if (choice === "contact") {
            navigate("/contact", { state: { course: message } });
        }
        else {
            alert("Please enter: main, home, or contact");
        }
    };

    return (
        <>
            <div className="head">
                <Link to="/" state={{ course: message }}>Main</Link>{" "}
                <Link to="/home" state={{ course: message }}>Home</Link>{" "}
                <Link to="/about" state={{ course: message }}>About</Link>{" "}
                <Link to="/contact" state={{ course: message }}>Contact</Link>

                <br /><br />

                <h1>This is the about page u know!!!!</h1>

                <input
                    type="text"
                    placeholder="Enter main / home / contact"
                    style={{
                        width: 400,
                        height: 100,
                        padding: 10,
                        color: "blue",
                        backgroundColor: "#daeff5ff",
                        fontSize: 20
                    }}
                    value={message}
                    onChange={(e) => {
                        setMessage(e.target.value);
                        localStorage.setItem("msg", e.target.value);
                    }}
                />

                <br /><br />

                <button onClick={() => handleBtnclick("/")} className="glass-btn">
                    Go to Main
                </button>

                <button onClick={() => handleBtnclick("/home")} className="glass-btn">
                    Go to Home
                </button>

                <button onClick={() => handleBtnclick("/contact")} className="glass-btn">
                    Go to Contact
                </button>

                <br /><br />

                <button onClick={handleUserChoice} className="glass-btn">
                    User Choice
                </button>
            </div>

            <p>I'm belongs to --- {location.state?.course}</p>
        </>
    );
}

export default About;
