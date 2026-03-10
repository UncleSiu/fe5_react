const Hero = () => {
  return (      
    <section className="hero" id="home">
        <div className="hero container">
            <h1>continue exploring</h1>
            <P>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dicta quia veritatis porro
                </P>
            {/* fix href */}
            <a href="#tours" className="btn hero-btn">
                explore tours</a>
        </div>
    </section>
  );
};

export default Hero;