import { FaLongArrowAltRight } from "react-icons/fa";

const HeroSection = () => {
  return (
    <main className="hero-section main">
      <div className="container grid grid-two-cols">
        <div className="hero-content">
          <h1 className="heading-xl">
            Explore the World, One Country at a Time
          </h1>

          <p className="paragraph">
            Discover the history, culture, and beauty of every nation.
            <br />
            Search, sort, and filter countries easily.
          </p>

          <button className="btn btn-darken btn-inline bg-white-box">
            Get Exploring <FaLongArrowAltRight />
          </button>
        </div>

        <div className="hero-image">
          <img
            src="/images/images logo.png"
            alt="world beauty"
            className="banner-image"
          />
        </div>
      </div>
    </main>
  );
};

export default HeroSection;
