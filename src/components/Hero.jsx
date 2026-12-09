import { Link } from "react-router-dom"
import heroimg from '../assets/heroImage.webp'

function Hero() {
    return (
        <section className="container">
            <div className="hero-flex">
                <div className="hero-text">
                    <h1>You deserve comfort, independence and a helping hand.</h1>
                    <p>Friendly, reliable home-support services for adults and older people in Leicester and surrounding areas.</p>
                    <div className="hero-cta">
                        <p>I'm looking for <br /> <span className="bold-text">Adult Care</span>
                            <br /> <strong>Services</strong></p>
                        <Link to="/services#specialist-care" className="hero-btn">Read more</Link>
                    </div>
                </div>
                <img src={heroimg} alt="healthcare professional caring for a patient" className='hero-img' width={500} height={500} />
            </div>
        </section>
    );
}

export default Hero;