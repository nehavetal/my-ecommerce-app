import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Navbar, Footer } from "../components/Index";

const PageNotFound = () => {
  const homeLinkRef = useRef(null);

  useEffect(() => {
    homeLinkRef.current?.focus();
  }, []);

  return (
    <>
      <Navbar />
      <main
        className="container my-5 py-5 text-center"
        aria-labelledby="notfound-heading"
        aria-live="assertive"
      >
        <section className="bg-light rounded p-5 shadow-sm">
          <h1
            id="notfound-heading"
            className="display-5 text-danger fw-bold mb-4"
          >
            404: Page Not Found
          </h1>
          <p className="lead mb-4">
            Oops! The page you're looking for doesn't exist or has been moved.
          </p>
          <Link
            to="/"
            className="btn btn-outline-dark fw-semibold px-4 py-2"
            ref={homeLinkRef}
          >
            <i className="fa fa-arrow-left me-2" aria-hidden="true"></i> Go Back
            to Home
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default PageNotFound;
