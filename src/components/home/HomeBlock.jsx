import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

// Карточка-«витрина» раздела на главной: заголовок, кусочек содержимого и ссылка «Открыть»
export default function HomeBlock({ title, to, linkText = 'Открыть →', children }) {
  return (
    <section className="card home-block">
      <div className="home-block-head">
        <h3>{title}</h3>
        <Link to={to} className="home-block-link">{linkText}</Link>
      </div>
      {children}
    </section>
  );
}
HomeBlock.propTypes = { title: PropTypes.node.isRequired, to: PropTypes.string.isRequired, linkText: PropTypes.string, children: PropTypes.node };
