import ServiceBlock from "./ServiceBlock"
import serviceImg1 from "../assets/service-img1.webp"
import serviceImg2 from "../assets/service-img2.webp"
import serviceImg3 from "../assets/service-img3.webp"
import serviceImg4 from "../assets/service-img4.webp"
import serviceImg5 from "../assets/service-img5.webp"
import serviceImg6 from "../assets/service-img6.webp"

function ServicesSection() {
    return (
        <section className="container">
            <div className="heading">
                <h2>Our Services</h2>
                <p>We offer practical, non-regulated support to make everyday life easier.</p>

            </div>
            <div className="services">
                <ServiceBlock
                    img={serviceImg3}
                    altText={"Caregiver assisting an elderly woman with colorful building blocks"}
                    title={"Companionship"}
                    text={"Friendly visits, conversation, games and social activities."}
                    link="/services"
                />
                <ServiceBlock
                    img={serviceImg2}
                    altText={""}
                    title={"Shopping Assistance"}
                    text={"Shopping trips, grocery collection and everyday errands."}
                    link="/services"
                    reverse
                />
                <ServiceBlock
                    img={serviceImg4}
                    altText={""}
                    title={"Domestic Assistance"}
                    text={"Light cleaning, dusting, vacuuming and tidying."}
                    link="/services"
                    reverse
                />
                <ServiceBlock
                    img={serviceImg5}
                    altText={""}
                    title={"Hospital-to-Home & Escorts"}
                    text={"Safe discharge settling-in & to LRI, Glenfield & GP visits."}
                    link="/services"
                />
                <ServiceBlock
                    img={serviceImg6}
                    altText={"Home care worker helping an older woman use a walker"}
                    title={"Meal Preparation"}
                    text={"Preparing simple meals and drinks."}
                    link="/services"
                    reverse
                />
                <ServiceBlock
                    img={serviceImg5}
                    altText={""}
                    title={"Social Outings"}
                    text={"Accompaniments on walks and community activities."}
                    link="/services"
                />
                <ServiceBlock
                    img={serviceImg5}
                    altText={""}
                    title={"Family Respite Sitting"}
                    text={"Reliable stay-in company so family carers can rest."}
                    link="/services"
                    reverse
                />
                <ServiceBlock
                    img={serviceImg5}
                    altText={""}
                    title={"Wellbeing Visits"}
                    text={"Friendly check-ins and social support."}
                    link="/services"
                />

            </div>
        </section>
    );
}

export default ServicesSection;