import { NavLink, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  console.log(error);

  return (
    <div>
      <h1>Error Page</h1>
      {error && <p>{error.statusText || error.message}</p>}
      <NavLink to="/">
        <button>Go Home Page</button>
      </NavLink>
    </div>
  );
};

export default ErrorPage;
