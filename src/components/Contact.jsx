import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../components/contact.css";
import profile from "../assets/profile.png";

function Contact() {
    const location = useLocation();
    const navigate = useNavigate();
    const [message, setMessage] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    // On page load
    useEffect(() => {
        alert(localStorage.getItem( "msg"));
    }, []);

    // Navigation buttons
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
        else if (choice === "about") {
            navigate("/about", { state: { course: message } });
        }
        else {
            alert("Please enter: main, home, or about");
        }
    };

    // Form handlers
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <>
            <div className="head">
                <nav className="nav">
                    <Link to="/" state={{ course: message }}>Main</Link>{" "}
                    <Link to="/home" state={{ course: message }}>Home</Link>{" "}
                    <Link to="/about" state={{ course: message }}>About</Link>{" "}
                    <Link to="/contact" state={{ course: message }}>Contact</Link>
                </nav>

                <h1>This is Contact Page</h1>

                <input
                    type="text"
                    placeholder="Enter main / home / about"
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

                <button onClick={() => handleBtnclick("/about")} className="glass-btn">
                    Go to About
                </button>

                <br /><br />

                <button onClick={handleUserChoice} className="glass-btn">
                    User Choice
                </button>
            </div>

            <div className="contact-container">
                <div className="contact-card">
                    <div className="photo-section">
                        <img src={profile} alt="Profile" />
                    </div>
                    <div className="info-section">
                        <p>I'm belongs to --- {location.state?.course}</p>
                        <p><span>ID Number:</span> 2500030558</p>
                        <p><span>Name:</span> Reddy Chaithra</p>
                        <p><span>Phone:</span> 3456789123</p>
                        <p><span>Email:</span> chaithra@gmail.com</p>
                        <p><span>Address:</span> Vijayawada, Andhra Pradesh</p>
                        <p><span>Department:</span> CSE</p>
                        <p><span>College:</span> KL UNIVERSITY</p>
                    </div>
                </div>

                <div className="contact-card message-card">
                    <h2>Send a Message</h2>
                    <form onSubmit={handleSubmit}>
                        <input
                            name="name"
                            type="text"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                        <input
                            name="email"
                            type="email"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                        <textarea
                            name="message"
                            placeholder="Your Message"
                            value={formData.message}
                            onChange={handleChange}
                            rows={4}
                        />
                        <button type="submit">Send Message</button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default Contact;
