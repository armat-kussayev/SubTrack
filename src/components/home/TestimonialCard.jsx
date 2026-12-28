import PropTypes from 'prop-types';
export default function TestimonialCard({ authorName, authorRole, avatar, text, date }) {
  return (
    <blockquote className="testimonial">
      <p>{text}</p>
      <footer>
        <img src={avatar} alt={authorName} width="36" height="36" />
        <div><b>{authorName}</b><small>{authorRole} · {date}</small></div>
      </footer>
    </blockquote>
  );
}
TestimonialCard.propTypes = { authorName: PropTypes.string.isRequired, authorRole: PropTypes.string, avatar: PropTypes.string, text: PropTypes.string.isRequired, date: PropTypes.string };
