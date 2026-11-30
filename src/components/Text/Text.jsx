import './Text.scss';

function Text({ size = 'md', children, className = '' }) {
  return <p className={`text text--${size} ${className}`.trim()}>{children}</p>;
}

export default Text;
