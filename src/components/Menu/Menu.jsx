import MenuItem from '../MenuItem/MenuItem';
import './Menu.scss';

function Menu({ items, modifier = 'horizontal' }) {
  return (
    <ul className={`menu menu--${modifier}`}>
      {items.map((item) => (
        <MenuItem key={item.href} label={item.label} href={item.href} />
      ))}
    </ul>
  );
}

export default Menu;
