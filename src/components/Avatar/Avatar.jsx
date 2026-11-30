import Image from '../Image/Image';
import './Avatar.scss';

function Avatar({ src, name, size = 'lg' }) {
  return (
    <div className={`avatar avatar--${size}`}>
      <Image className="avatar__image" src={src} alt={name} />
    </div>
  );
}

export default Avatar;
