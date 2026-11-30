import './Logo.scss';

function Logo({ text, href = '/' }) {
  return (
    <a className="logo" href={href}>
      <span className="logo__text">{text}</span>
    </a>
  );
}

export default Logo;
