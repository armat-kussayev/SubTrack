import PropTypes from 'prop-types';
import Button from '../common/Button.jsx';
export default function HeroSection({ heading, subheading, buttonText, onButtonClick }) {
  return (
    <section className="hero">
      <h1>{heading}</h1>
      <p>{subheading}</p>
      <Button onClick={onButtonClick}>{buttonText}</Button>
    </section>
  );
}
HeroSection.propTypes = { heading: PropTypes.string.isRequired, subheading: PropTypes.string.isRequired, buttonText: PropTypes.string.isRequired, onButtonClick: PropTypes.func };
