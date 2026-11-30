import './Link.scss';

function Link({ href, children, external = false }) {
  const extra = external ? { target: '_blank', rel: 'noreferrer' } : {};
  return <a className="link" href={href} {...extra}>{children}</a>;
}

export default Link;
