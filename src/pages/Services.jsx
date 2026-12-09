import { useEffect } from "react"
import { useLocation } from "react-router-dom"

import Header from "../components/Header"
import Footer from "../components/Footer"
import ServiceCard from "../components/ServiceCard"
import CtaBanner from "../components/CtaBanner"
import serviceImg2 from "../assets/service-img2.webp"
import serviceImg3 from "../assets/service-img3.webp"
import serviceImg4 from "../assets/service-img4.webp"
import serviceImg5 from "../assets/service-img5.webp"
import serviceImg6 from "../assets/service-img6.webp"
import collageBottomLeftImg from "../assets/services-hero-img.webp"
import collageBottomRightImg from "../assets/autism-patient.webp"
import logoSmall from "../assets/logo-small.svg"



function Services() {

    const location = useLocation();
    useEffect(() => {
        if (location.hash) {
            const el = document.getElementById(location.hash.slice(1));
            if (el) {
                setTimeout(() => {
                    el.scrollIntoView({ behavior: "smooth" });
                }, 100);
            }
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, [location]);

    return (
        <>
            <Header />
            <section id="hero-section">
                <div className="services-hero">
                    <div className="services-hero-badge">
                        <h1>Our Services</h1>
                    </div>
                </div>
                <div className="services-hero-description">
                    <p>Abdel Healthcare supports individuals who need specialist care and support.
                        <br />
                        We help adults and older people with disabilities and needs to live the life they choose
                        <br />
                        through a person-centered care. <br />
                        We offer practical, non-regulated support to make everyday life easier.</p>
                </div>
            </section>
            <div className="container">
                <ServiceCard
                    id="companionship"
                    title="Companionship"
                    titleColor="#C30000"
                    bgColor="#FFDACF"
                    description="Friendly visits, conversation, games and social activities."
                    listText="Our companionship support includes:"
                    listItems={[
                        "Friendly visits",
                        "Conversation and company",
                        "Games and pastimes",
                        "Social activities",
                    ]}
                    image={serviceImg3}
                    imageAlt="Caregiver assisting an elderly woman with colorful building blocks"
                    reverse={false}
                />
                <ServiceCard
                    id="shopping-assistance"
                    title="Shopping Assistance"
                    titleColor="#9C00C3"
                    bgColor="#CFDDFF"
                    description="Shopping trips, grocery collection and everyday errands."
                    listText="Our shopping assistance includes:"
                    listItems={[
                        "Shopping trips",
                        "Grocery collection",
                        "Everyday errands",
                    ]}
                    image={serviceImg2}
                    imageAlt="Shopping assistance support"
                    reverse={true}
                />
                <ServiceCard
                    id="domestic-assistance"
                    title="Domestic Assistance"
                    titleColor="#9C00C3"
                    bgColor="#F1D9FF"
                    description="Light cleaning, dusting, vacuuming and tidying."
                    listText="Our domestic assistance includes:"
                    listItems={[
                        "Light cleaning",
                        "Dusting",
                        "Vacuuming",
                        "Tidying",
                    ]}
                    image={serviceImg4}
                    imageAlt="Domestic assistance support"
                    reverse={false}
                />
                <ServiceCard
                    id="hospital-to-home-escorts"
                    title="Hospital-to-Home & Escorts"
                    titleColor="#0065C3"
                    bgColor="#9EE5FF"
                    description="Safe discharge settling-in & to LRI, Glenfield & GP visits."
                    listText="Our hospital-to-home and escort support includes:"
                    listItems={[
                        "Safe discharge settling-in",
                        "Escorts to LRI (Leicester Royal Infirmary)",
                        "Escorts to Glenfield Hospital",
                        "Accompaniment to GP visits",
                    ]}
                    image={serviceImg5}
                    imageAlt="Hospital-to-home and appointment escort support"
                    reverse={true}
                />
                <ServiceCard
                    id="meal-preparation"
                    title="Meal Preparation"
                    titleColor="#C30000"
                    bgColor="#FFDACF"
                    description="Preparing simple meals and drinks."
                    listText="Our meal preparation support includes:"
                    listItems={[
                        "Preparing simple meals",
                        "Preparing drinks",
                    ]}
                    image={serviceImg6}
                    imageAlt="Home care worker helping an older woman use a walker"
                    reverse={false}
                />
                <ServiceCard
                    id="social-outings"
                    title="Social Outings"
                    titleColor="#9C00C3"
                    bgColor="#CFDDFF"
                    description="Accompaniments on walks and community activities."
                    listText="Our social outings support includes:"
                    listItems={[
                        "Accompaniments on walks",
                        "Support attending community activities",
                    ]}
                    image={serviceImg5}
                    imageAlt="Social outings support"
                    reverse={true}
                />
                <ServiceCard
                    id="family-respite-sitting"
                    title="Family Respite Sitting"
                    titleColor="#9C00C3"
                    bgColor="#F1D9FF"
                    description="Reliable stay-in company so family carers can rest."
                    listText="Our family respite sitting includes:"
                    listItems={[
                        "Reliable stay-in company",
                        "Peace of mind so family carers can rest",
                    ]}
                    image={serviceImg5}
                    imageAlt="Family respite sitting support"
                    reverse={false}
                />
                <ServiceCard
                    id="wellbeing-visits"
                    title="Wellbeing Visits"
                    titleColor="#0065C3"
                    bgColor="#9EE5FF"
                    description="Friendly check-ins and social support."
                    listText="Our wellbeing visits include:"
                    listItems={[
                        "Friendly check-ins",
                        "Social support",
                    ]}
                    image={serviceImg5}
                    imageAlt="Wellbeing visits support"
                    reverse={true}
                />
            </div>
            <div className="collage-wrapper">
                <div className="collage-top">
                    <img src={serviceImg5} alt="Caregiver assisting elderly patient" />
                </div>
                <div className="collage-logo">
                    <img src={logoSmall} alt="Abdel Healthcare logo" />
                </div>
                <div className="collage-bottom">
                    <div className="collage-bottom-img">
                        <img src={collageBottomLeftImg} alt="Caregiver with child in wheelchair" />
                    </div>
                    <div className="collage-bottom-img">
                        <img src={collageBottomRightImg} alt="Caregiver and young person laughing" />
                    </div>
                </div>
            </div>
            <CtaBanner />
            <Footer />
        </>
    );
}

export default Services;