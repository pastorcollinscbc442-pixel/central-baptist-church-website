const services = [
  { day: "Sunday", name: "Gospel Service", time: "9:00 AM – 12:00 PM", mark: "01" },
  { day: "Sunday", name: "Children’s Sunday School", time: "2:00 PM – 4:00 PM", mark: "02" },
  { day: "Wednesday", name: "Bible Study & Prayer Meeting", time: "6:30 PM – 8:30 PM", mark: "03" },
  { day: "Saturday", name: "Evangelism & Visitation", time: "2:00 PM – 4:00 PM", mark: "04" },
];

const values = [
  { number: "01", title: "Scripture above all", text: "We are committed to the authority of God’s Word in faith and life." },
  { number: "02", title: "Christ at the centre", text: "We gather to worship Jesus Christ and make Him known." },
  { number: "03", title: "Growing together", text: "We encourage discipleship, prayer, and faithful service in the church." },
  { number: "04", title: "Good news for all", text: "We share the gospel and welcome our neighbours with love." },
];

const ministries = [
  { title: "Children’s Sunday School", day: "Sundays · 2:00 PM", text: "A dedicated time for children to learn and grow in the Scriptures." },
  { title: "Bible Study & Prayer", day: "Wednesdays · 6:30 PM", text: "Come together for biblical teaching, prayer, and fellowship." },
  { title: "Evangelism & Visitation", day: "Saturdays · 2:00 PM", text: "Take part in sharing the gospel and caring for our community." },
];

function ArrowIcon() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Central Baptist Church home">
          <span className="brand-mark" aria-hidden="true"><span>✝</span></span>
          <span className="brand-name">CENTRAL BAPTIST<small>CHURCH · OYARIFA</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#welcome">Welcome</a><a href="#about">About</a><a href="#ministries">Ministries</a><a href="#beliefs">What we believe</a><a href="#contact">Contact</a>
        </nav>
        <a className="header-visit" href="#service-times">Plan a visit <ArrowIcon /></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-pattern" aria-hidden="true" />
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow"><span /> A church family in Oyarifa, Accra</p>
            <h1>Rooted in the Word.<br /><em>Growing in grace.</em></h1>
            <p className="hero-copy">A Bible-believing Baptist church gathering to worship Christ, grow as disciples, and share the hope of the gospel.</p>
            <div className="hero-actions"><a className="button button-gold" href="#service-times">Join us this Sunday <ArrowIcon /></a><a className="text-link light-link" href="#welcome">Get to know us <span aria-hidden="true">↓</span></a></div>
          </div>
          <div className="hero-note"><span className="note-line" /> <span>Worship · Discipleship · Evangelism</span></div>
          <div className="hero-verse"><span>“</span><p>To God be the glory<br />in the church and in Christ Jesus.</p><small>EPHESIANS 3:21</small></div>
        </section>

        <section className="welcome section-pad" id="welcome">
          <div className="section-label"><span>01</span> WELCOME</div>
          <div className="welcome-copy"><p className="eyebrow">You are welcome here</p><h2>A place to belong.<br /><em>A Saviour to know.</em></h2><p>Whether you are exploring faith, new to Oyarifa, or looking for a church home, we would love to welcome you. Come as you are and worship with us.</p><a className="text-link" href="#contact">We’d love to meet you <ArrowIcon /></a></div>
          <div className="welcome-stamp" aria-label="Central Baptist Church, Oyarifa, Accra"><span>CHRIST</span><b>✝</b><span>OUR FOUNDATION</span></div>
        </section>

        <section className="services section-pad" id="service-times">
          <div className="services-heading"><div><div className="section-label light-label"><span>02</span> GATHER WITH US</div><h2>There’s a seat<br />for <em>you.</em></h2></div><p>Worship, learn, pray, and serve alongside our church family throughout the week.</p></div>
          <div className="service-list">{services.map((service) => <article className="service-row" key={service.mark}><span className="service-mark">{service.mark}</span><div className="service-name"><span>{service.day}</span><h3>{service.name}</h3></div><p>{service.time}</p><a href="#contact" aria-label={`Ask about ${service.name}`}><ArrowIcon /></a></article>)}</div>
          <p className="time-note">All times are local to Accra, Ghana.</p>
        </section>

        <section className="pastor section-pad" id="about">
          <div className="pastor-art" aria-hidden="true"><div className="pastor-initial">C</div><span className="art-caption">SERVING THE CHURCH<br />AND THE GOSPEL</span></div>
          <div className="pastor-copy"><div className="section-label"><span>03</span> OUR PASTOR</div><p className="eyebrow">Meet our pastor</p><h2>Pastor Collins<br /><em>Opoku Kofi</em></h2><p>Pastor Collins Opoku Kofi serves Central Baptist Church, Oyarifa. We are thankful for his ministry as our church grows in the knowledge of God’s Word and the grace of Jesus Christ.</p><a className="text-link" href="#contact">Come and say hello <ArrowIcon /></a></div>
        </section>

        <section className="mission section-pad" id="mission">
          <div className="mission-title"><div className="section-label light-label"><span>04</span> WHY WE’RE HERE</div><h2>Our purpose,<br /><em>in His service.</em></h2></div>
          <div className="mission-cards"><article><span className="card-kicker">OUR MISSION</span><p>To lead people to become fully devoted and committed followers of Jesus Christ.</p><span className="card-cross" aria-hidden="true">✝</span></article><article><span className="card-kicker">OUR VISION</span><p>To be a church that trains and equips its members for effective Christian ministry while bringing as many people as possible into a saving relationship with Jesus Christ.</p><span className="card-cross" aria-hidden="true">✝</span></article></div>
        </section>

        <section className="values section-pad">
          <div className="values-intro"><div className="section-label"><span>05</span> WHAT SHAPES US</div><h2>Faithful in<br /><em>what matters.</em></h2><p>Our life together is shaped by the good news of Jesus and the truth of Scripture.</p></div>
          <div className="value-grid">{values.map((value) => <article key={value.number}><span>{value.number}</span><h3>{value.title}</h3><p>{value.text}</p></article>)}</div>
        </section>

        <section className="beliefs section-pad" id="beliefs">
          <div className="beliefs-top"><div><div className="section-label"><span>06</span> WHAT WE BELIEVE</div><h2>Grounded in<br /><em>historic faith.</em></h2></div><div className="beliefs-copy"><p>We are a Baptist church committed to the authority of Scripture and the doctrines expressed in the 1689 Second London Baptist Confession of Faith.</p><p>The confession gives a careful summary of historic Baptist belief, always under the authority of God’s Word.</p></div></div>
          <div className="confession-banner"><div className="confession-symbol" aria-hidden="true">✝</div><div><span className="card-kicker">A HISTORIC SUMMARY OF BIBLICAL DOCTRINE</span><h3>The 1689 Baptist Confession</h3></div><a href="https://founders.org/library/the-1689-confession/" target="_blank" rel="noreferrer" className="button button-outline">Read the confession <ArrowIcon /></a></div>
        </section>

        <section className="ministries section-pad" id="ministries">
          <div className="ministries-heading"><div><div className="section-label"><span>07</span> LIFE TOGETHER</div><h2>Find your place<br /><em>to grow and serve.</em></h2></div><p>There are many ways to connect, grow in faith, and serve our neighbours.</p></div>
          <div className="ministry-grid">{ministries.map((ministry, index) => <article key={ministry.title}><span className="ministry-number">0{index + 1}</span><h3>{ministry.title}</h3><span className="ministry-day">{ministry.day}</span><p>{ministry.text}</p><a href="#service-times" aria-label={`Learn about ${ministry.title}`}><ArrowIcon /></a></article>)}</div>
        </section>

        <section className="app-callout section-pad">
          <div className="app-icon" aria-hidden="true"><span>✝</span></div><div><div className="section-label light-label"><span>08</span> STAY CONNECTED</div><h2>Church life,<br /><em>wherever you are.</em></h2><p>We’re preparing a church app to help our community stay connected. App details will be shared here when available.</p></div><span className="coming-soon">COMING SOON</span>
        </section>

        <section className="location section-pad" id="contact">
          <div className="location-copy"><div className="section-label"><span>09</span> FIND US</div><h2>We’ll leave<br /><em>the light on.</em></h2><p>We look forward to welcoming you to Central Baptist Church, Oyarifa.</p><div className="address-block"><span className="card-kicker">OUR ADDRESS</span><address>Oyarifa Filling, near the Kuottam Estate<br />Naval Orange Street<br />GPS: GM-146-3300<br />Accra, Ghana</address></div><div className="contact-links"><a href="tel:+233249224151">+233 (0) 249 224 151</a><a href="tel:+233547115656">+233 (0) 547 115 656</a><a href="mailto:centralbaptistchurchoyarifa@gmail.com">centralbaptistchurchoyarifa@gmail.com</a></div><a className="button button-dark" href="https://maps.app.goo.gl/Nhcfvq4oHWvSFyw58" target="_blank" rel="noreferrer">Open in Google Maps <ArrowIcon /></a></div>
          <div className="map-card"><div className="map-grid" aria-hidden="true"><span className="map-road road-one"/><span className="map-road road-two"/><span className="map-road road-three"/><span className="map-green green-one"/><span className="map-green green-two"/><span className="map-pin"><b>✝</b></span></div><div className="map-caption"><span>📍</span><div><b>Central Baptist Church</b><small>Oyarifa, Accra, Ghana · GM-146-3300</small></div></div></div>
        </section>
      </main>

      <footer className="site-footer"><a className="brand footer-brand" href="#home"><span className="brand-mark" aria-hidden="true"><span>✝</span></span><span className="brand-name">CENTRAL BAPTIST<small>CHURCH · OYARIFA</small></span></a><p>Rooted in the Word. Growing in grace.</p><div className="footer-bottom"><span>© {new Date().getFullYear()} Central Baptist Church, Oyarifa, Accra.</span><a href="#home">Back to top ↑</a></div></footer>
    </>
  );
}
