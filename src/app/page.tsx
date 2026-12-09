import Image from "next/image";
import churchLogo from "../../../public/church logo.png";
import churchFamily from "../../../public/church family.jpg";
import pastorPhoto from "../../../public/pastor collins.png";

const gatherings = [
  { day: "Sunday", title: "Sunday Worship Service", time: "9:00 AM – 11:30 AM", note: "Join us for worship, prayer, and the preaching of God’s Word." },
  { day: "Sunday", title: "Sunday School", time: "1:30 PM – 4:00 PM", note: "Biblical teaching for children from age 3 and above. Venue: Naval Orange Street, Oyarifa." },
  { day: "Sunday", title: "AWANA Children’s Ministry", time: "Sunday afternoons", note: "A Christ-centred programme helping children know, love, and serve the Lord." },
];

const values = [
  { title: "Put God First", verse: "Matthew 22:37", text: "We love the Lord with all our heart, soul, and mind." },
  { title: "Love for Humanity", verse: "Matthew 22:39; John 13:34–35", text: "We love our neighbours and care for one another as Christ has loved us." },
  { title: "The Finished Work of Jesus Christ", verse: "Ephesians 2:8–9; Acts 4:12", text: "Our salvation rests in the grace of God through Jesus Christ alone." },
  { title: "The Authority of God’s Word", verse: "2 Timothy 3:16–17", text: "Scripture governs what we believe, teach, and practise." },
  { title: "Contributors, Not Consumers", verse: "2 Timothy 4:11", text: "Every believer is called to participate in the work of Christian ministry." },
  { title: "United as the Body of Christ", verse: "1 Corinthians 12:12–27", text: "We serve together in love, using our gifts for the good of the church." },
];

const ministries = [
  { title: "Children’s Ministry & AWANA", text: "We teach children the Scriptures and encourage them to trust and follow Jesus. Our AWANA programme welcomes children from the wider Oyarifa community." },
  { title: "Bible Teaching & Discipleship", text: "We seek to grow as faithful disciples through the careful teaching, study, and application of God’s Word." },
  { title: "Women’s Ministry", text: "A place for women to grow in the faith, encourage one another, pray, and serve the Lord together." },
  { title: "Prayer & Fellowship", text: "We gather to seek the Lord, care for one another, and strengthen our unity as a church family." },
  { title: "Evangelism & Outreach", text: "We desire to make Christ known and share the good news of salvation with our neighbours." },
  { title: "Christian Service", text: "We encourage every member to use their God-given abilities to build up the church and serve others." },
];

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Central Baptist Church Oyarifa home">
          <Image className="brand-logo" src={churchLogo} alt="Central Baptist Church Oyarifa logo" width={48} height={48} priority />
          <span className="brand-name">CENTRAL BAPTIST<small>CHURCH · OYARIFA, ACCRA</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#welcome">Welcome</a><a href="#about">About us</a><a href="#gather">Gatherings</a><a href="#ministries">Ministries</a><a href="#beliefs">Beliefs</a><a href="#contact">Contact</a>
        </nav>
        <details className="mobile-menu"><summary aria-label="Open navigation menu">Menu <span aria-hidden="true">☰</span></summary><nav aria-label="Mobile navigation"><a href="#welcome">Welcome</a><a href="#about">About us</a><a href="#gather">Gatherings</a><a href="#ministries">Ministries</a><a href="#beliefs">Beliefs</a><a href="#contact">Contact</a></nav></details>
        <a className="header-visit" href="#gather">Plan your visit <Arrow /></a>
      </header>

      <main>
        <section className="hero" id="home">
          <Image src={churchFamily} alt="The Central Baptist Church family" fill priority sizes="100vw" className="hero-photo" />
          <div className="hero-pattern" aria-hidden="true" />
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow"><span /> A Bible-believing church in Oyarifa, Accra</p>
            <h1>Rooted in the Word.<br /><em>Growing in grace.</em></h1>
            <p className="hero-copy">We are a Baptist church committed to the authority of Scripture, the finished work of Jesus Christ, faithful discipleship, and sharing the hope of the gospel.</p>
            <div className="hero-actions"><a className="button button-gold" href="#gather">Worship with us <Arrow /></a><a className="text-link light-link" href="#welcome">Get to know us <span aria-hidden="true">↓</span></a></div>
          </div>
          <div className="hero-note"><span className="note-line" /> Worship · Discipleship · Evangelism</div>
          <div className="hero-verse"><span>“</span><p>To Him be glory in the church and in Christ Jesus.</p><small>EPHESIANS 3:21</small></div>
        </section>

        <section className="welcome section-pad" id="welcome">
          <div className="section-label"><span>01</span> YOU ARE WELCOME</div>
          <div className="welcome-copy"><p className="eyebrow">A church family for the community</p><h2>Come and worship.<br /><em>Grow with us.</em></h2><p>Whether you are new to Oyarifa, exploring the Christian faith, or looking for a church family, you are warmly welcome at Central Baptist Church. Join us as we worship God, learn from His Word, and encourage one another in Christ.</p><a className="text-link" href="#contact">We look forward to meeting you <Arrow /></a></div>
          <div className="welcome-stamp" aria-label="Christ is our foundation"><span>CHRIST</span><b>✝</b><span>OUR FOUNDATION</span></div>
        </section>

        <section className="services section-pad" id="gather">
          <div className="services-heading"><div><div className="section-label light-label"><span>02</span> GATHER WITH US</div><h2>Worship, learn,<br />and <em>grow.</em></h2></div><p>We would be glad to have you join us. All gathering times are local to Accra, Ghana.</p></div>
          <div className="service-list">{gatherings.map((item, index) => <article className="service-row" key={item.title}><span className="service-mark">0{index + 1}</span><div className="service-name"><span>{item.day}</span><h3>{item.title}</h3><small>{item.note}</small></div><p>{item.time}</p><a href="#contact" aria-label={`Ask about ${item.title}`}><Arrow /></a></article>)}</div>
          <p className="time-note">For the latest programme updates, please contact the church.</p>
        </section>

        <section className="pastor section-pad" id="about">
          <div className="pastor-art" aria-label="Pastoral ministry illustration"><Image src={pastorPhoto} alt="Pastor Collins Opoku Kofi" fill sizes="(max-width: 760px) 100vw, 50vw" className="pastor-photo" /><span className="art-caption">SERVING THE CHURCH<br />AND THE GOSPEL</span></div>
          <div className="pastor-copy"><div className="section-label"><span>03</span> ABOUT OUR CHURCH</div><p className="eyebrow">Our pastor</p><h2>Pastor Collins<br /><em>Opoku Kofi</em></h2><p>Central Baptist Church, Oyarifa is a Bible-believing Baptist congregation in Accra, Ghana. Under the pastoral ministry of Pastor Collins Opoku Kofi, we seek to honour Christ, proclaim the gospel, teach the whole counsel of God, and equip believers for faithful Christian service.</p><a className="text-link" href="#contact">Connect with the church <Arrow /></a></div>
        </section>

        <section className="mission section-pad">
          <div className="mission-title"><div className="section-label light-label"><span>04</span> OUR PURPOSE</div><h2>Living for Christ.<br /><em>Serving His people.</em></h2></div>
          <div className="mission-cards"><article><span className="card-kicker">OUR MISSION</span><p>To lead people to become fully devoted and committed followers of Jesus Christ.</p><span className="card-cross" aria-hidden="true">✝</span></article><article><span className="card-kicker">OUR VISION</span><p>To be a church that trains and equips its members for effective Christian ministry, to be with the Lord in heaven and bring as many people along.</p><span className="card-cross" aria-hidden="true">✝</span></article></div>
        </section>

        <section className="values section-pad">
          <div className="values-intro"><div className="section-label"><span>05</span> OUR CORE VALUES</div><h2>Truth that shapes<br /><em>how we live.</em></h2><p>These convictions guide our worship, relationships, witness, and service.</p></div>
          <div className="value-grid">{values.map((value, index) => <article key={value.title}><span>0{index + 1}</span><h3>{value.title}</h3><small className="value-verse">{value.verse}</small><p>{value.text}</p></article>)}</div>
        </section>

        <section className="beliefs section-pad" id="beliefs">
          <div className="beliefs-top"><div><div className="section-label"><span>06</span> WHAT WE BELIEVE</div><h2>Grounded in<br /><em>historic Baptist faith.</em></h2></div><div className="beliefs-copy"><p>We are committed to the authority and sufficiency of the Bible and to the historic doctrines of the Christian faith as summarised in the 1689 Second London Baptist Confession of Faith.</p><p>This confession is a helpful summary of our doctrinal convictions, always subject to the supreme authority of Holy Scripture.</p></div></div>
          <div className="confession-banner"><div className="confession-symbol" aria-hidden="true">✝</div><div><span className="card-kicker">OUR DOCTRINAL SUMMARY</span><h3>The 1689 Second London Baptist Confession</h3></div><a href="https://founders.org/library/the-1689-confession/" target="_blank" rel="noreferrer" className="button button-outline">Read the confession <Arrow /></a></div>
        </section>

        <section className="ministries section-pad" id="ministries">
          <div className="ministries-heading"><div><div className="section-label"><span>07</span> LIFE TOGETHER</div><h2>Growing in faith.<br /><em>Serving together.</em></h2></div><p>We want every generation to hear God’s Word, grow in Christ, and take part in the life and ministry of the church.</p></div>
          <div className="ministry-grid">{ministries.map((ministry, index) => <article key={ministry.title}><span className="ministry-number">0{index + 1}</span><h3>{ministry.title}</h3><p>{ministry.text}</p><a href="#contact" aria-label={`Enquire about ${ministry.title}`}><Arrow /></a></article>)}</div>
        </section>

        <section className="theme-callout section-pad">
          <div className="section-label light-label"><span>08</span> LOOKING AHEAD TO 2027</div>
          <p className="theme-kicker">OUR CHURCH THEME</p>
          <h2>Called to shine;<br /><em>created to glorify God.</em></h2>
          <p className="theme-verse">“Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.” <b>Matthew 5:16</b></p>
        </section>

        <section className="app-callout section-pad">
          <div className="app-icon" aria-hidden="true">✝</div><div><div className="section-label light-label"><span>09</span> STAY CONNECTED</div><h2>Church life,<br /><em>wherever you are.</em></h2><p>We are preparing digital resources to help members follow the Bible reading plan, keep up with church news, and stay connected. Further details will be announced by the church.</p></div><span className="coming-soon">IN DEVELOPMENT</span>
        </section>

        <section className="location section-pad" id="contact">
          <div className="location-copy"><div className="section-label"><span>10</span> PLAN YOUR VISIT</div><h2>We would love<br /><em>to welcome you.</em></h2><p>Come worship with us at Central Baptist Church, Oyarifa, Accra.</p><div className="address-block"><span className="card-kicker">CHURCH ADDRESS</span><address>Oyarifa Filling, near Kuottam Estate<br />Naval Orange Street, Oyarifa<br />GPS: GM-146-3300<br />Accra, Ghana</address></div><div className="contact-links"><a href="tel:+233547115656">+233 547 115 656</a><a href="tel:+233249224151">+233 249 224 151</a><a href="mailto:centralbaptistoyarifa@gmail.com">centralbaptistchurchoyarifa@gmail.com</a></div><a className="button button-dark" href="https://maps.app.goo.gl/Nhcfvq4oHWvSFyw58" target="_blank" rel="noreferrer">Get directions <Arrow /></a></div>
          <div className="map-card"><iframe title="Map showing Central Baptist Church Oyarifa" src="https://www.google.com/maps?q=GM-146-3300%20Oyarifa%20Accra&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><div className="map-caption"><span aria-hidden="true">⌖</span><div><b>Central Baptist Church</b><small>Oyarifa, Accra, Ghana · GM-146-3300</small></div></div></div>
        </section>
      </main>

      <footer className="site-footer"><a className="brand footer-brand" href="#home"><span className="brand-mark" aria-hidden="true">✝</span><span className="brand-name">CENTRAL BAPTIST<small>CHURCH · OYARIFA, ACCRA</small></span></a><p>Rooted in the Word. Growing in grace.</p><div className="footer-bottom"><span>© {new Date().getFullYear()} Central Baptist Church, Oyarifa, Accra.</span><a href="#home">Back to top ↑</a></div></footer>
    </>
  );
}
