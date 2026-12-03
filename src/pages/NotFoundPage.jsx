import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="content-page not-found-page">
      <p className="section-number">404 / PAGE NOT FOUND</p>
      <h1>This page isn't here.</h1>
      <Link to="/" viewTransition className="primary-button">Back to home <span aria-hidden="true">↗</span></Link>
    </section>
  );
}

export default NotFoundPage;
