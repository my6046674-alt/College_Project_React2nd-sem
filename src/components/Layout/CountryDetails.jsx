import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { getCountryIndData } from "../../api/postApi";
import Loader from "../UI/Loader";

const CountryDetails = () => {
  const { id } = useParams();

  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCountry = async () => {
      try {
        const res = await getCountryIndData(id);
        setCountry(res.data?.[0] || null);
      } catch (error) {
        console.error("Country fetch error:", error);
        setCountry(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCountry();
  }, [id]);

  if (loading) return <Loader />;
  if (!country) return <p>No country data found</p>;

  return (
    <section className="card country-details-card container">
      <div className="container-card bg-white-box">

        <img
          src={country.flags?.svg}
          alt={country.flags?.alt || country.name?.common}
          className="flag"
        />

        <div className="countryInfo">
          <p className="card-title">{country.name?.official}</p>

          <p>
            <span className="card-description">Population:</span>{" "}
            {country.population?.toLocaleString()}
          </p>

          <p>
            <span className="card-description">Region:</span>{" "}
            {country.region || "N/A"}
          </p>

          <p>
            <span className="card-description">Sub Region:</span>{" "}
            {country.subregion || "N/A"}
          </p>

          <p>
            <span className="card-description">Capital:</span>{" "}
            {country.capital?.[0] || "N/A"}
          </p>

          <p>
            <span className="card-description">Top Level Domain:</span>{" "}
            {country.tld?.[0] || "N/A"}
          </p>

          <p>
            <span className="card-description">Currencies:</span>{" "}
            {country.currencies
              ? Object.values(country.currencies)
                  .map((cur) => cur.name)
                  .join(", ")
              : "N/A"}
          </p>

          <p>
            <span className="card-description">Languages:</span>{" "}
            {country.languages
              ? Object.values(country.languages).join(", ")
              : "N/A"}
          </p>
        </div>

        <div className="country-card-backBtn">
          <NavLink to="/country">
            <button>Go Back</button>
          </NavLink>
        </div>

      </div>
    </section>
  );
};

export default CountryDetails;

