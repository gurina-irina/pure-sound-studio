import './Tooltip.scss';

function Tooltip({ text, children }) {
  return (
    <span className="tooltip" tabIndex={0}>
      {children}
      <span className="tooltip__bubble" role="tooltip">{text}</span>
    </span>
  );
}

export default Tooltip;
