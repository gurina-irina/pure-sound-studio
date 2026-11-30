import { useState } from 'react';
import Icon from '../Icon/Icon';
import Text from '../Text/Text';
import './Faq.scss';

function Faq({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <ul className="faq">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <li key={item.question} className={`faq__item ${isOpen ? 'faq__item--open' : ''}`.trim()}>
            <button
              type="button"
              className="faq__question"
              onClick={() => handleToggle(index)}
              aria-expanded={isOpen}
            >
              <span>{item.question}</span>
              <Icon size={28}>
                <path d="M12 4v16" />
                <path d="M4 12h16" />
              </Icon>
            </button>
            <div className="faq__answer">
              <div className="faq__answer-inner">
                <Text size="md">{item.answer}</Text>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default Faq;