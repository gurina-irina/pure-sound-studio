import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Main from './components/Main/Main';
import Section from './components/Section/Section';
import Card from './components/Card/Card';
import Button from './components/Button/Button';
import Image from './components/Image/Image';
import Text from './components/Text/Text';
import Title from './components/Title/Title';
import Avatar from './components/Avatar/Avatar';
import Tooltip from './components/Tooltip/Tooltip';
import Faq from './components/Faq/Faq';
import Footer from './components/Footer/Footer';
import {
  menuItems, heroContent, aboutContent, services,
  gearCategories, team, contactInfo, socials,
  faqItems, footerLinks,
} from './data/content';
import './App.scss';  

function App() {
  return (
    <>
      <Header menuItems={menuItems} />
      <Main>
        <Hero {...heroContent} />

                <Section id="about">
          <div className="about">
            <div className="about__media">
              <Image src={aboutContent.image} alt="Pure Sound studio interior" />
            </div>
            <div className="about__text">
              <Title level={2}>About Us</Title> 
              
              {aboutContent.paragraphs.map((p) => (
                <Text key={p} size="lg">{p}</Text>
              ))}
              <Button variant="outline">Read More</Button>
            </div>
          </div>
        </Section>

        {/* Секция Services */}
        <Section id="services" title="Our Services" subtitle="What we do" modifier="alt">
          <div className="grid grid--3">
            {services.map((s) => (
              <Card key={s.id} image={s.image} icon={s.icon} title={s.title} text={s.text}>
                <Button variant="outline">Learn More</Button>
              </Card>
            ))}
          </div>
        </Section>

        {/* Секция Gear */}
        <Section id="gear" title="Our Gear" subtitle="The equipment">
          <div className="grid grid--5">
            {gearCategories.map((g) => (
              <Card key={g.id} variant="gear" image={g.image} title={g.title} text={g.text} />
            ))}
          </div>
        </Section>

        {/* Секция Team */}
        <Section id="team" title="Our Team" subtitle="The people" modifier="alt">
          <div className="grid grid--4">
            {team.map((m) => (
              <div key={m.id} className="member">
                  <Avatar src={m.photo} name={m.name} />
                <Title level={4}>{m.name}</Title>
                <Text size="sm">{m.role}</Text>
              </div>
            ))}
          </div>
        </Section>

        {/* Секция FAQ */}
         <Section id="faq" title="FAQ" subtitle="Questions" modifier="center">
          <Faq items={faqItems} />
        </Section>
      </Main>
      <Footer links={footerLinks} socials={socials} contactInfo={contactInfo} />
    </>
  );
}

export default App;