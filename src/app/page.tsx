import Image from "next/image";
import churchLogo from "../../../public/church logo.png";
import churchFamily from "../../../public/church family.jpg";
import pastorPhoto from "../../../public/pastor collins.png";

const ministries = [
  ["Children’s Ministry & AWANA", "Helping children know the Scriptures, trust Christ, and grow in the faith. Our children’s programme also welcomes families from the Oyarifa community."],
  ["Bible Teaching & Discipleship", "Growing together through the careful teaching, study, and practical application of God’s Word."],
  ["Women’s Ministry", "Encouraging women to grow in Christ through prayer, fellowship, thanksgiving, and service."],
  ["Prayer & Fellowship", "Seeking the Lord together and strengthening our love and care for one another."],
  ["Evangelism & Outreach", "Making the good news of Jesus Christ known in our homes and community."],
  ["Christian Service", "Equipping and encouraging every member to contribute to the work of ministry."],
];

const values = [
  ["Put God First", "Matthew 22:37", "Loving God with all our heart, soul, and mind."],
  ["Love for Humanity", "Matthew 22:39; John 13:34–35", "Loving our neighbours and one another as Christ has loved us."],
  ["The Finished Work of Christ", "Ephesians 2:8–9; Acts 4:12", "Trusting in Jesus Christ alone for salvation."],
  ["The Authority of God’s Word", "2 Timothy 3:16–17", "Allowing Scripture to govern what we believe, teach, and practise."],
  ["Contributors, Not Consumers", "2 Timothy 4:11", "Taking part in the work of Christian ministry."],
  ["United as Christ’s Body", "1 Corinthians 12:12–27", "Serving together in love for the good of the church."],
];

const gatherings = [
  { time: "SUNDAY · 9:00 AM – 11:30 AM", title: "Sunday Worship Service", detail: "Worship, prayer, fellowship, and the preaching of God’s Word.", place: "Church Auditorium, Oyarifa Filling" },
  { time: "SUNDAY · 1:30 PM – 4:00 PM", title: "Sunday School", detail: "Biblical teaching for children from age 3 and above.", place: "Naval Orange Street, Oyarifa Filling" },
  { time: "CHILDREN & FAMILIES", title: "AWANA Children’s Ministry", detail: "A Scripture-centred programme that encourages children to know and follow the Lord.", place: "Contact the church for programme details" },
];

function Arrow() { return <span aria-hidden="true" className="arrow">↗</span>; }

export default function Home() {
  return (
    <main id="top">
      <header className="header">
        <a className="brand" href="#top" aria-label="Central Baptist Church home">
          <Image src={churchLogo} alt="Central Baptist Church Oyarifa logo" width={58} height={58} priority />
          <span><b>CENTRAL BAPTIST CHURCH</b><small>OYARIFA · ACCRA, GHANA</small></span>
        </a>
        <nav className="nav" aria-label="Main navigation">
          <a href="#about">About</a><a href="#gatherings">Gatherings</a><a href="#ministries">Ministries</a><a href="#events">Events</a><a href="#gallery">Gallery</a><a href="#sermons">Sermons</a><a href="#beliefs">Our Beliefs</a><a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href="#gatherings">Plan a visit <Arrow /></a>
        <details className="mobile-nav"><summary>Menu ☰</summary><div><a href="#about">About</a><a href="#gatherings">Gatherings</a><a href="#ministries">Ministries</a><a href="#events">Events</a><a href="#gallery">Gallery</a><a href="#sermons">Sermons</a><a href="#beliefs">Our Beliefs</a><a href="#contact">Contact</a></div></details>
      </header>

      <section className="hero">
        <Image className="hero-image" src={churchFamily} alt="Church family gathered together" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow"><span /> A BIBLE-BELIEVING BAPTIST CHURCH IN OYARIFA</p>
          <h1>Worship Christ.<br /><em>Grow in His Word.</em></h1>
          <p className="hero-text">A church family committed to the authority of Scripture, the finished work of Jesus Christ, faithful discipleship, and sharing the hope of the gospel.</p>
          <div className="hero-buttons"><a className="button gold" href="#gatherings">Join us this Sunday <Arrow /></a><a className="button clear" href="#about">Discover our church <span>↓</span></a></div>
        </div>
        <div className="hero-bottom"><span>CHRIST-CENTRED WORSHIP</span><span>·</span><span>BIBLICAL DISCIPLESHIP</span><span>·</span><span>GOSPEL WITNESS</span></div>
      </section>

      <section className="welcome section" id="about">
        <div className="section-tag">01 / WELCOME</div>
        <div className="welcome-main">
          <p className="eyebrow dark">YOU ARE WELCOME HERE</p>
          <h2>A place to worship,<br /><em>learn, and belong.</em></h2>
          <p>Whether you live in Oyarifa, are visiting the area, or are seeking a church where the Bible is taught, we would be glad to welcome you. Come and worship with us as we grow together in the grace and knowledge of our Lord Jesus Christ.</p>
          <a className="inline-link" href="#contact">We look forward to meeting you <Arrow /></a>
        </div>
        <div className="welcome-note"><span>“</span><p>To Him be glory in the church and in Christ Jesus throughout all generations.</p><small>EPHESIANS 3:21</small></div>
      </section>

      <section className="gatherings section" id="gatherings">
        <div className="section-heading inverse">
          <div><div className="section-tag">02 / GATHER WITH US</div><h2>Make room for<br /><em>God’s Word.</em></h2></div>
          <p>We invite you to join our church family. All times shown are Ghana local time (GMT).</p>
        </div>
        <div className="gather-list">
          {gatherings.map((item, i) => <article className="gather-item" key={item.title}>
            <span className="gather-index">0{i + 1}</span>
            <div><small>{item.time}</small><h3>{item.title}</h3><p>{item.detail}</p><span className="gather-place">{item.place}</span></div>
            <a href="#contact" aria-label={`Enquire about ${item.title}`}><Arrow /></a>
          </article>)}
        </div>
      </section>

      <section className="mission section">
        <div className="mission-copy">
          <div className="section-tag">03 / OUR PURPOSE</div>
          <h2>Following Jesus.<br /><em>Making disciples.</em></h2>
          <p>Our life together is shaped by the gospel and by the call to love God, love people, and serve faithfully.</p>
        </div>
        <div className="purpose-cards">
          <article><small>OUR MISSION</small><p>To lead people to become fully devoted and committed followers of Jesus Christ.</p></article>
          <article><small>OUR VISION</small><p>To train and equip members for effective Christian ministry, to be with the Lord in heaven, and to bring as many people along.</p></article>
        </div>
      </section>

      <section className="pastor section">
        <div className="pastor-photo-wrap"><Image src={pastorPhoto} alt="Pastor Collins Opoku Kofi" fill sizes="(max-width: 760px) 100vw, 48vw" className="pastor-photo" /></div>
        <div className="pastor-copy"><div className="section-tag">04 / PASTORAL MINISTRY</div><p className="eyebrow dark">SERVING THE CHURCH</p><h2>Pastor Collins<br /><em>Opoku Kofi</em></h2><p>Central Baptist Church, Oyarifa is a Baptist congregation seeking to honour Christ through the faithful preaching of Scripture, the proclamation of the gospel, and the equipping of believers for Christian ministry.</p><p>Our desire is to grow together in faithfulness to the Lord and in love for our neighbours.</p><a className="inline-link" href="#contact">Connect with the church <Arrow /></a></div>
      </section>

      <section className="ministries section" id="ministries">
        <div className="section-heading">
          <div><div className="section-tag">05 / LIFE TOGETHER</div><h2>Growing in faith.<br /><em>Serving together.</em></h2></div>
          <p>Every generation matters. We encourage members to grow in the Word and take part in the work of ministry.</p>
        </div>
        <div className="ministry-grid">{ministries.map((item, i) => <article key={item[0]}><span>0{i + 1}</span><h3>{item[0]}</h3><p>{item[1]}</p></article>)}</div>
      </section>



      <section className="events section" id="events">
        <div className="events-heading">
          <div><div className="section-tag">06 / CHURCH LIFE & ANNOUNCEMENTS</div><h2>Stay connected.<br /><em>Be part of it.</em></h2></div>
          <p>Keep up with the life of our church. Regular gatherings are listed below; dates and details for special programmes are confirmed through our church contact channels.</p>
        </div>
        <div className="events-grid">
          <article className="event-card">
            <span className="event-label">EVERY SUNDAY</span>
            <h3>Worship & Sunday School</h3>
            <p>Join us for worship, the preaching of God’s Word, and age-appropriate Bible teaching for children.</p>
            <div className="event-detail"><b>9:00 AM – 11:30 AM</b><span>Sunday Worship · Church Auditorium</span></div>
            <div className="event-detail"><b>1:30 PM – 4:00 PM</b><span>Sunday School · Naval Orange Street</span></div>
          </article>
          <article className="event-card event-card-dark">
            <span className="event-label">CHURCH PROGRAMMES</span>
            <h3>Special services & ministry events</h3>
            <p>Prayer meetings, conferences, thanksgiving services, AWANA activities, and other church programmes are announced as dates are confirmed.</p>
            <a href="https://www.facebook.com/share/1Afg3zztyJ/" target="_blank" rel="noreferrer">View church announcements <Arrow /></a>
            <a href="tel:+233547115656">Call for programme details <Arrow /></a>
          </article>
        </div>
      </section>


      <section className="gallery section" id="gallery">
        <div className="gallery-heading">
          <div><div className="section-tag">07 / A GLIMPSE OF CHURCH LIFE</div><h2>Growing together<br /><em>as one family.</em></h2></div>
          <p>A small glimpse of our church family and pastoral ministry. More photographs will be added as approved images become available.</p>
        </div>
        <div className="gallery-grid">
          <figure className="gallery-family"><Image src={churchFamily} alt="Members of the Central Baptist Church family gathered together" fill sizes="(max-width: 760px) 100vw, 65vw" /><figcaption>Our church family</figcaption></figure>
          <figure className="gallery-pastor"><Image src={pastorPhoto} alt="Pastor Collins serving in pastoral ministry" fill sizes="(max-width: 760px) 100vw, 35vw" /><figcaption>Pastoral ministry</figcaption></figure>
        </div>
      </section>

      <section className="sermons section" id="sermons">
        <div className="sermons-copy">
          <div className="section-tag">08 / SERMONS & BIBLE TEACHING</div>
          <h2>Hear the Word.<br /><em>Grow in the truth.</em></h2>
          <p>Continue learning with biblical preaching and teaching from Central Baptist Church, Oyarifa. Visit our YouTube channel for available messages, services, and church updates.</p>
          <a className="button gold" href="https://youtube.com/@centralbaptistchurchoyarifa" target="_blank" rel="noreferrer">Watch on YouTube <Arrow /></a>
        </div>
        <div className="sermons-note">
          <span className="sermons-mark">“</span>
          <p>Faith comes from hearing, and hearing through the word of Christ.</p>
          <small>ROMANS 10:17</small>
          <a href="https://youtube.com/@centralbaptistchurchoyarifa" target="_blank" rel="noreferrer">Explore our video channel <Arrow /></a>
        </div>
      </section>

      <section className="beliefs section" id="beliefs">
        <div className="beliefs-top"><div><div className="section-tag">09 / OUR CONVICTIONS</div><h2>Built on the<br /><em>truth of Scripture.</em></h2></div><p>These core values guide our worship, relationships, witness, and service. We believe the Bible is God’s Word and the final authority for faith and life.</p></div>
        <div className="values-grid">{values.map((item, i) => <article key={item[0]}><span>0{i + 1}</span><h3>{item[0]}</h3><small>{item[1]}</small><p>{item[2]}</p></article>)}</div>
        <div className="confession"><div><small>OUR DOCTRINAL SUMMARY</small><h3>The 1689 Second London Baptist Confession</h3><p>A historic summary of our doctrinal convictions, always subject to the supreme authority of Holy Scripture.</p></div><a className="button outline" href="https://founders.org/library/the-1689-confession/" target="_blank" rel="noreferrer">Read the confession <Arrow /></a></div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-copy"><div className="section-tag">10 / PLAN YOUR VISIT</div><h2>Come worship<br /><em>with us.</em></h2><p>We would be delighted to welcome you to Central Baptist Church, Oyarifa-Accra.</p>
          <div className="contact-block"><small>OUR LOCATION</small><p>Oyarifa Filling, near Kuottam Estate<br />Naval Orange Street, Oyarifa<br />GPS: GM-146-3300<br />Accra, Ghana</p></div>
          <div className="contact-block"><small>GET IN TOUCH</small><p><a href="tel:+233547115656">+233 547 115 656</a><br /><a href="tel:+233249224151">+233 249 224 151</a><br /><a href="mailto:centralbaptistoyarifa@gmail.com">centralbaptistoyarifa@gmail.com</a></p></div>
          <a className="button navy" href="https://www.google.com/maps/search/?api=1&query=GM-146-3300%20Oyarifa%20Accra" target="_blank" rel="noreferrer">Get directions <Arrow /></a>
        </div>
        <div className="contact-image"><Image src={churchFamily} alt="The Central Baptist Church family" fill sizes="(max-width: 760px) 100vw, 50vw" /></div>
      </section>

      <footer className="footer">
        <div className="footer-main"><a className="brand footer-brand" href="#top"><Image src={churchLogo} alt="" width={48} height={48} /><span><b>CENTRAL BAPTIST CHURCH</b><small>OYARIFA · ACCRA, GHANA</small></span></a><div className="footer-social" aria-label="Follow Central Baptist Church on social media"><small>FOLLOW OUR CHURCH</small><a href="https://youtube.com/@centralbaptistchurchoyarifa" target="_blank" rel="noreferrer" aria-label="Central Baptist Church on YouTube">YouTube <Arrow /></a><a href="https://www.facebook.com/share/1Afg3zztyJ/" target="_blank" rel="noreferrer" aria-label="Central Baptist Church on Facebook">Facebook <Arrow /></a></div><p>Rooted in the Word.<br /><em>Growing in grace.</em></p></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Central Baptist Church, Oyarifa-Accra.</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
