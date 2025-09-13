import heroimage from "./assets/hero.svg";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-center">
        <div className="hero-title">
          <h1>contentful CMS</h1>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sed
            excepturi dolore tempore distinctio veniam nulla sapiente eius
            cumque et saepe!
          </p>
        </div>
        <div className="img-container">
          <img src={heroimage} alt="hero image" className="img" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
