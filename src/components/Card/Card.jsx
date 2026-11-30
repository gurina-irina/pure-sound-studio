import Image from '../Image/Image';
import Icon from '../Icon/Icon';
import Title from '../Title/Title';
import Text from '../Text/Text';
import './Card.scss';

function Card({ image, icon, title, text, children, variant = 'service' }) {
  return (
    <article className={`card card--${variant}`}>
      <div className="card__media">
        <Image className="card__image" src={image} alt={title} />
      </div>
      <div className="card__body">
        {icon && <Icon name={icon} size={32} />}
        <Title level={3}>{title}</Title>
        <Text size="sm">{text}</Text>
        {children && <div className="card__action">{children}</div>}
      </div>
    </article>
  );
}

export default Card;
