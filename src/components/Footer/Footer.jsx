import Menu from '../Menu/Menu';
import Icon from '../Icon/Icon';
import Title from '../Title/Title';
import Tooltip from '../Tooltip/Tooltip';
import Text from '../Text/Text';
import './Footer.scss';

function Footer({ links, socials, contactInfo }) {
  return (
    <footer id="contacts" className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__contacts">
            <Title level={4}>Contact Us</Title>
            <ul className="footer__contact-list">
              <li><span className="footer__label">Phone</span>{contactInfo.phone}</li>
              <li><span className="footer__label">Email</span>{contactInfo.email}</li>
              <li><span className="footer__label">Address</span>{contactInfo.address}</li>
              <li><span className="footer__label">Working hours</span>{contactInfo.hours}</li>
            </ul>
          </div>

          <div className="footer__links">
            <Menu items={links} modifier="vertical" />
          </div>

          <ul className="footer__socials">
            {socials.map((s) => (
              <li key={s.name}>
                <Tooltip text={s.label}>
                  <a className="footer__social-link" href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                    <Icon name={s.name} />
                  </a>
                </Tooltip>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__bottom">
          <Text size="sm">© {new Date().getFullYear()} Pure Sound Studio. All rights reserved.</Text>
        </div>
      </div>
    </footer>
  );
}

export default Footer;