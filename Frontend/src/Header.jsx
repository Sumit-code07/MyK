import "./style/header.css"
export default function Header(){
    return(
        <header>
        <h1><a href="Link">Welcome to myKishanganj.com</a> </h1>
        <br/>
        <nav>
            <img className="logo" src="MyKLogo.png" alt="Logo" />
            <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="services.html">Services</a></li>
                <li><a href="ads.html">Ads</a></li>
                <li><a href="Gallary.html">Gallery</a></li>
                <li><a href="FAQs.html">FAQs</a></li>
                <li><a href="contact.html">Contact us</a></li>
                <li className="login">
                    <a href="login.html">
                        <img src="profileIcon.png" alt="Profile" />
                        <span className="login-text">Login/Register</span>
                    </a>
                </li>
            </ul>
        </nav>
    </header>
    )
}