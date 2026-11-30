import './MenuItem.scss';

function MenuItem({ label, href }) {
  return (
    <li className="menu-item">
      <a className="menu-item__link" href={href}>{label}</a>
    </li>
  );
}

export default MenuItem;
