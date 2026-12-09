import Card from './Card';
import shieldIcon from '../assets/shield.svg';
import personIcon from '../assets/person.svg';

function Intro() {
    return (
        <section className="container">
            <div className="intro">
                <h2>Why Choose Us?</h2>
                <div className="intro-grid">
                    <Card
                        img={shieldIcon}
                        title={"Friendly and Respectful Service"}
                        text={"Receive friendly, compassionate, and respectful care from a team that genuinely cares about your well-being and dignity"}
                        altText={"Shield icon"}
                    />
                    <Card
                        img={personIcon}
                        title={"Reliable and Flexible Support"}
                        text={"Whether you need ongoing care or one-time help, we adapt to your schedule and changing needs."}
                        altText={"Person Icon"}
                    />
                    <Card
                        img={shieldIcon}
                        title={"Individual Support Arrangements"}
                        text={"Support tailored to your goals, preferences, and unique needs."}
                        altText={"Shield Icon"}
                    />
                    <Card
                        img={personIcon}
                        title={"Helping People Maintain Independence"}
                        text={"We empower you to live life on your terms by providing the right support at the right time."}
                        altText={"Person Icon"}
                    />
                    <div className="img-card">

                    </div>
                </div>
            </div>
        </section>
    );
}

export default Intro;