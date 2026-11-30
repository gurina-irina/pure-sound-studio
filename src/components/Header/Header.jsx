import { useEffect, useState } from 'react';
import Logo from '../Logo/Logo';
import Menu from '../Menu/Menu';
import Button from '../Button/Button';
import './Header.scss';

function Header({ menuItems }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBookClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`.trim()}>
      <div className="container header__inner">
        <Logo text="Pure Sound" href="#hero" />
        <nav className="header__nav">
          <Menu items={menuItems} />
        </nav>
        <div className="header__action">
          <Button variant="outline" onClick={handleBookClick}>Book Session</Button>
        </div>
      </div>
    </header>
  );
}

export default Header;
