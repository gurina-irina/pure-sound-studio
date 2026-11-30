import Image from '../Image/Image';
import Title from '../Title/Title';
import Text from '../Text/Text';
import Button from '../Button/Button';
import './Hero.scss';

function Hero({ kicker, title, text, image }) {
  const handleClick = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      <Image className="hero__bg" src={image} alt="Pure Sound recording studio" loading="eager" />
      <div className="hero__overlay" />
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__kicker">{kicker}</span>
          <Title level={1}>{title}</Title>
          <Text size="lg">{text}</Text>
          <Button variant="primary" onClick={handleClick}>Our Services</Button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
