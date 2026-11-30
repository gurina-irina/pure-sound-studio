import './Title.scss';

function Title({ level = 2, children, className = '' }) {
  const Tag = `h${level}`;
  return <Tag className={`title title--h${level} ${className}`.trim()}>{children}</Tag>;
}

export default Title;
