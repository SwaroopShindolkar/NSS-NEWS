import React from "react";

const About = () => {
  return (
    <div style={{ padding: "60px", maxWidth: "800px", margin: "auto", background: "lightblue", borderRadius: "30%"}}>
      <h1>About Us</h1>
      <br />
      <br />

      <section>
        <h2>Our Mission and Vision</h2> <br />
        <p>
          DJS NSS, the NSS unit of Dwarkadas J. Sanghvi College of Engineering,
          started in 2005. Our mission is to foster the all-round development of
          society, addressing socio-economic problems and sustainability crises
          caused by global warming. We aim to transform individuals into resilient
          and capable citizens, encouraging both technical advancements and
          societal contributions.
        </p><br />
      </section>

      <section>
        <h2>Our Activities</h2><br />
        <p>
          Our activities include regular meetings, organizing events, and forging
          lifelong connections among volunteers. We strive to connect with nature
          and rural areas, providing holistic development and opportunities for
          personal growth.
        </p><br />
      </section>
    </div>
  );
};

export default About;
