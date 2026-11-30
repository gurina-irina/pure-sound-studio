import Title from '../Title/Title';
import './Section.scss';

function Section({ id, title, subtitle, children, modifier = 'default' }) {
  return (
    <section id={id} className={`section section--${modifier}`}>
      <div className="container">
        {title && (
          <header className="section__header">
            {subtitle && <span className="section__subtitle">{subtitle}</span>}
            <Title level={2}>{title}</Title>
          </header>
        )}
        <div className="section__content">{children}</div>
      </div>
    </section>
  );
}

export default Section;
