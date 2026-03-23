import { NavLink } from "react-router-dom";

const Headers = () => {
  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/review">Review</NavLink>
      <NavLink to="/country">Country</NavLink>
    </nav>
  );
};

export default Headers;
