function Header() {
    return (
        <>
            <div className="overlay" />
            <a href="#0" className="scrollToTop">
                <i className="fas fa-angle-up" />
            </a>
            {/* ==========Overlay========== */}
            {/* ==========Header-Section========== */}
            <header className="header-section">
                <div className="container">
                    <div className="header-wrapper">
                        <div className="logo">
                            <a href="index.html">
                                <img src="assets/images/logo/logo.png" alt="logo" />
                            </a>
                        </div>
                        <ul className="menu">
                            <li>
                                <a href="#0" className="active">Home</a>
                                <ul className="submenu">
                                    <li>
                                        <a href="/Home1">Home One</a>
                                    </li>
                                    <li>
                                        <a href="/" className="active">Home Two</a>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <a href="#0">movies</a>
                                <ul className="submenu">
                                    <li>
                                        <a href="/Grid">Movie Grid</a>
                                    </li>
                                    <li>
                                        <a href="/List">Movie List</a>
                                    </li>
                                    <li>
                                        <a href="/Details">Movie Details</a>
                                    </li>
                                    <li>
                                        <a href="/Details2">Movie Details 2</a>
                                    </li>
                                    <li>
                                        <a href="/Ticket_plan">Movie Ticket Plan</a>
                                    </li>
                                    <li>
                                        <a href="/Seat_plan">Movie Seat Plan</a>
                                    </li>
                                    <li>
                                        <a href="/Checkout">Movie Checkout</a>
                                    </li>
                                    <li>
                                        <a href="/Food">Movie Food</a>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <a href="#0">events</a>
                                <ul className="submenu">
                                    <li>
                                        <a href="/Events">Events</a>
                                    </li>
                                    <li>
                                        <a href="/Events_details">Event Details</a>
                                    </li>
                                    <li>
                                        <a href="/Specker">Event Speaker</a>
                                    </li>
                                    <li>
                                        <a href="/Ticket">Event Ticket</a>
                                    </li>
                                    <li>
                                        <a href="/Event_Checkout">Event Checkout</a>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <a href="#0">sports</a>
                                <ul className="submenu">
                                    <li>
                                        <a href="/Sports">Sports</a>
                                    </li>
                                    <li>
                                        <a href="/Sports_Details">Sport Details</a>
                                    </li>
                                    <li>
                                        <a href="/Sports_Ticket">Sport Ticket</a>
                                    </li>
                                    <li>
                                        <a href="/Sports_Checkout">Sport Checkout</a>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <a href="#0">pages</a>
                                <ul className="submenu">
                                    <li>
                                        <a href="/Aboutus">About Us</a>
                                    </li>
                                    <li>
                                        <a href="/App_download">Apps Download</a>
                                    </li>
                                    <li>
                                        <a href="/Signin">Sign In</a>
                                    </li>
                                    <li>
                                        <a href="/Signup">Sign Up</a>
                                    </li>
                                    <li>
                                        <a href="/Error">404</a>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <a href="#0">blog</a>
                                <ul className="submenu">
                                    <li>
                                        <a href="/Blog">Blog</a>
                                    </li>
                                    <li>
                                        <a href="/Single">Blog Single</a>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <a href="contact.html">contact</a>
                            </li>
                            <li className="header-button pr-0">
                                <a href="/Signup">join us</a>
                            </li>
                        </ul>
                        <div className="header-bar d-lg-none">
                            <span />
                            <span />
                            <span />
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}
export default Header;