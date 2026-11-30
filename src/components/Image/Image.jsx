import './Image.scss';

function Image({ src, alt, className = '', loading = 'lazy' }) {
  return <img className={`image ${className}`.trim()} src={src} alt={alt} loading={loading} />;
}

export default Image;
