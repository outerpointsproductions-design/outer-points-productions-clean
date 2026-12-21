import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Play, Trophy, Calendar, Users, Radio, Star, Mail, Camera, Handshake, ChevronRight } from 'lucide-react';
import './styles.css';
import { supabase } from './supabaseClient.js';
const A='/assets/';
const img=(n)=>A+n;
const sponsors=[
['JB Cases','3d-sponsor-logos-7-1-1.png','https://jbcases.com'] ,['American Family Insurance','amfam-1.png','https://www.amfam.com/agents/wisconsin/appleton/joseph-porter'],['Avenue Auto','avenue-auto.png','https://www.avenueautoofoshkosh.com'],['Brave Billiards','brave-1.png','https://www.brave-billiards.com'],['BridgeMates','bridgemates-1.png','https://www.facebook.com/share/g/19W9qbqVLs/'],,['Conscious Carnivore','conscious-1.png','https://conscious-carnivore.com'],['DKM Carpentry','dkm-1.png','mailto:david@dkmcarpentryllc.com'],['Dumper Dan’s','dumper-1.png','https://www.dumperdan.com/'],['El Poblano','El Poblano.png','https://elpoblanogrill.com/'],['Home Sweet Home','home-sweet-home-1.png','https://www.homes.com/real-estate-agents/bobbi-jo-kunz/lsy5z3d/'],,['Johnko Express','johnko-1.png','https://www.johnkoexpress.com/'],,['LK Painting & Staining','lk-1.png'],['Midstate Amusement Games','midstate-1.png','https://midstateamusements.com'],['J. Pechauer Custom Cues','pechauer.png','https://pechauer.com/'],,['Sorce Martial Arts','sorce.png','https://sorcemartialarts.com/'],,['The Corner Pocket','the-corner-pocket.png','https://www.facebook.com/profile.php?id=61558185584431'],,['Tovar Construction','tovar.png','https://tovarconstructionllc.com/'],,['The Varsity Club','varsity-3.png','https://thevarsitycluboshkosh.com/'],,['Vince D Tattoos','vincent.png','https://gallery83tattoo.com/'],,['WIBHOF','wibhof-5.png','https://wibhof.org'],['WPPS','wpps.png','https://www.facebook.com/share/g/1Fd3dRninr/'],,['Onboard Sportswear','Onboard Sportswear.png','https://onboardsportswear.com']
];
const eventCards=[
 ['The Breaking Point™','12 contestants. One survivor. Pressure-packed pool challenges, elimination battles, and unforgettable moments as players fight to become the first-ever Breaking Point champion.','the-breaking-point-21-2.png','/breaking-point'],
 ['KO Challenge 1.7','550 & under Fargo tournament. $265 entry, optional $50 side pot, schedule-your-own matches, and a $4,000 champion prize with a full field.','KO Challenge 1.7 flyer.png','#badger-ko-signup'],
['Champions Hall','KO Challenge history, champions, unforgettable moments, feature matches, and full event replays.','champions-hall.png','/champions-hall']
];
const champions=[
  ['Zander Rasmussen','KO 1.6 Champion','zander-4.jpg'],
  ['Charlie Wolfe','KO 1.2 Champion','matches-by-name-12-charlie-wolfe.png'],
  ['Jason Harlan','KO 1.3 Champion','matches-by-name-11-jason-harlan.png'],
  ['Kaden Hillman & Taylor Collar','KO Challenge 4.0 Champions','ko-challenge-4-0-champions.png'],
  ['Mike Schultz & Lee Thomas','KO Challenge 4.1 Champions','ko-challenge-4-1-champions.png']
];
const gallery=[
 ['Broadcast Booth','booth.jpg'],['Venue Feature Table','thumbnail-img-9248.jpg'],['Varsity Club Diamond Room','thumbnail-img-9246.jpg'],['View From Booth','Booth View.jpeg'],['Challenge Chips','challenge-chips.jpg'],['Cheddar’s Table','cheddars-table.png']
];
const matchArchive=[
['KO 1.1 Finals','Mike Schultz vs. Al Holden','matches-by-name-2-1-1-finals.jpg','https://youtube.com/live/lNrcSRq71mo'],['Ultimate KO Challenge','Kenny Engichy vs. Rudy McGill','kenny-and-rudy-png.png','https://youtube.com/live/LR_ybag8LoA?feature=share'],['Ultimate KO Finals','Patrick Racette vs. Jeremy Fedkenheuer','ultimate-ko-10-ball-jeremy-fedkenheuer-vs-patrick-racette.png'],['KO Challenge Finals','Tim Stockinger vs. Tarek Hamdan','finals-1.jpg','https://youtube.com/live/Ar6Yckq_AYs?feature=share'],['KO 1.5 Finals','Julie Fleming • Damien Bettinger • Randy Thiry','ko-1-5-7-6-1.png','https://youtube.com/live/DQ8IHmruxjk']
];
const stats=[['Events & Series','KO Challenge • Masters • Breaking Point'],['Broadcast Style','Multi-camera, commentary, overlays'],['Core Venue','The Varsity Club • Oshkosh, WI'],['Mission','Grow Wisconsin Pool Through Media']];
const tournamentOptions = [
  {
  name: 'KO Challenge 1.7',
  minFargo: 0,
  maxFargo: 550,
  description: '550 & under • $265 entry • Optional $50 side pot',
  signup: 'https://docs.google.com/forms/d/e/1FAIpQLSdebg7hGoEzyjwunxdWo7cWCVCMWy32b5lqquuSw94F_FdgtA/viewform'
},
  {
    name: 'Blindside Challenge — 500 & Under',
    minFargo: 0,
    maxFargo: 500,
    description: 'Blindside Challenge • 500 Fargo and under',
    signup: 'https://docs.google.com/forms/d/e/1FAIpQLSd0odFqpTIVPRVRxFcFZq4Hgb2gDoWbsZzP4hug-VllsYTjFg/viewform?usp=header'
  },
  {
    name: 'Blindside Challenge — 501–550',
    minFargo: 501,
    maxFargo: 550,
    description: 'Blindside Challenge • 501–550 Fargo division',
    signup: 'https://docs.google.com/forms/d/e/1FAIpQLSd0odFqpTIVPRVRxFcFZq4Hgb2gDoWbsZzP4hug-VllsYTjFg/viewform?usp=header'
  },
  {
    name: 'Blindside Challenge — 551–600',
    minFargo: 551,
    maxFargo: 600,
    description: 'Blindside Challenge • 551–600 Fargo division',
    signup: 'https://docs.google.com/forms/d/e/1FAIpQLSd0odFqpTIVPRVRxFcFZq4Hgb2gDoWbsZzP4hug-VllsYTjFg/viewform?usp=header'
  },
  {
    name: 'Blindside Challenge — 601–650',
    minFargo: 601,
    maxFargo: 650,
    description: 'Blindside Challenge • 601–650 Fargo division',
    signup: 'https://docs.google.com/forms/d/e/1FAIpQLSd0odFqpTIVPRVRxFcFZq4Hgb2gDoWbsZzP4hug-VllsYTjFg/viewform?usp=header'
  },
  {
    name: 'Blindside Challenge — Open',
    minFargo: 651,
    maxFargo: 9999,
    description: 'Blindside Challenge • 651 Fargo and above',
    signup: 'https://docs.google.com/forms/d/e/1FAIpQLSd0odFqpTIVPRVRxFcFZq4Hgb2gDoWbsZzP4hug-VllsYTjFg/viewform?usp=header'
  }
];
function SectionTitle({ eyebrow, title, children }) {
  return (
    <div className="sectionTitle">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  );
}

function Header(){
  return (
    <header className="nav">
      <nav style={{ marginLeft: 'auto' }}>
       <a href="/breaking-point">The Breaking Point</a>
        <a
 href="https://docs.google.com/forms/d/e/1FAIpQLSdebg7hGoEzyjwunxdWo7cWCVCMWy32b5lqquuSw94F_FdgtA/viewform"
  target="_blank"
  rel="noopener noreferrer"
>
  KO 1.7 Signup
</a>
        <a href="/champions-hall">Champions Hall</a>
        <a href="#sponsors">Sponsors</a>
        <a href="#media">Media</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

function BreakingPointPage() {
  return (
    <>
      <Header />

      <main className="wrap" style={{ paddingTop: '60px', paddingBottom: '80px' }}>
       
<div
  style={{
    background: 'linear-gradient(135deg, rgba(4, 49, 88, 0.95), rgba(3, 17, 31, 0.95))',
    border: '1px solid rgba(74, 195, 255, 0.45)',
    borderRadius: '24px',
    padding: '32px',
    marginBottom: '40px'
  }}
>
  <h2 style={{ marginTop: 0 }}>What Is The Breaking Point?</h2>

  <p>
  The Breaking Point is an original pool competition series created by
  Outer Points Productions. Twelve contestants face intense, original
  challenges designed to test far more than shot-making, including strategy,
  safety play, adaptability, decision-making, and composure under pressure.
</p>

<p style={{ marginBottom: 0 }}>
  Players are eliminated throughout the competition until only one survivor
  remains to become The Breaking Point champion.
</p>

<a
  className="btn"
  href="https://youtu.be/BA2pwpDq08w"
  target="_blank"
  rel="noopener noreferrer"
  style={{
  display: 'inline-flex',
  marginTop: '24px',
  background: '#FF0000',
  borderColor: '#FF0000',
  color: '#FFFFFF'
}}
>
  Watch The Video
</a>
</div>

<div
  style={{
    background: 'linear-gradient(135deg, rgba(4, 49, 88, 0.95), rgba(3, 17, 31, 0.95))',
    border: '1px solid rgba(74, 195, 255, 0.45)',
    borderRadius: '24px',
    padding: '32px',
    marginBottom: '40px'
  }}
>
  <h2 style={{ marginTop: 0 }}>Thank You to Our Sponsors</h2>

  <p>
    The Breaking Point would not be possible without the incredible sponsors
    who believed in this vision from the beginning. Your support helps us give
    players a bigger stage, showcase their stories, and bring something fresh
    and exciting to the pool community.
  </p>

  <div style={{ marginTop: '32px' }}>
  <h3 style={{ marginBottom: '8px' }}>Proudly Supported By</h3>

  <p style={{ marginTop: 0 }}>
    Click a sponsor’s logo to visit their website or Facebook page.
  </p>

  <div className="sponsorGrid">
    {sponsors
  .filter(([n]) => n === 'JB Cases' || n === 'Onboard Sportswear')
  .map(([n, p, link]) => (
      <a
        className="sponsor"
        key={n}
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        style={{ cursor: 'pointer', textDecoration: 'none' }}
      >
        <img
  src={img(p)}
  alt={n}
  style={{
    width: '100%',
    height: '220px',
    objectFit: 'contain'
  }}
/>
        <span>{n}</span>
      </a>
    ))}
  </div>
</div>
</div>

 
 
  <SectionTitle
  eyebrow="The Breaking Point™"
  title="Meet The Contestants"
>
  12 players. 12 stories. One survivor.
</SectionTitle>
   
     <div className="breakingPointGrid">

  <div className="contestantCard">
    <img src={img('1-Bill Larson.png')} alt="Bill Larson" />
  </div>

  <a
    className="contestantCard videoCard"
    href="https://youtu.be/FVZqMQW5gGQ"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src={img('2-Zander Rasmussen.png')} alt="Zander Rasmussen" />
    <span>WATCH ZANDER'S STORY ▶</span>
  </a>

  <div className="contestantCard">
    <img src={img('3-Derek Tauschek.png')} alt="Derek Tauschek" />
  </div>

  <a
    className="contestantCard videoCard"
    href="https://youtu.be/Ps4GlJhp6o8"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src={img('4-Donny Bailey Jr..png')} alt="Donny Bailey Jr." />
    <span>WATCH DONNY'S STORY ▶</span>
  </a>

  <a
    className="contestantCard videoCard"
    href="https://youtu.be/TOTFRuguXPo"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src={img('5-Tony Vierra.png')} alt="Tony Vierra" />
    <span>WATCH TONY'S STORY ▶</span>
  </a>

  <a
  className="contestantCard videoCard"
  href="https://youtu.be/IQBlip0Kv8o"
  target="_blank"
  rel="noopener noreferrer"
>
  <img src={img('6-Vincent Schroeder.png')} alt="Vincent Schroeder" />
  <span>WATCH VINCENT'S STORY ▶</span>
</a>

  <a
    className="contestantCard videoCard"
    href="https://youtu.be/2nsvG2LoeA4"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src={img('7-Jeff Trentadue.png')} alt="Jeff Trentadue" />
    <span>WATCH JEFF'S STORY ▶</span>
  </a>

  <a
  className="contestantCard videoCard"
  href="https://youtu.be/LKh2hIW08Co"
  target="_blank"
  rel="noopener noreferrer"
>
  <img src={img('8-Mike Benoy.png')} alt="Mike Benoy" />
  <span>WATCH MIKE'S STORY ▶</span>
</a>

  <a
  className="contestantCard videoCard"
  href="https://youtu.be/q870HbtZ7KQ"
  target="_blank"
  rel="noopener noreferrer"
>
  <img src={img('9-Corey Cyert.png')} alt="Corey Cyert" />
  <span>WATCH COREY'S STORY ▶</span>
</a>

  <div className="contestantCard">
    <img src={img('10-JR Villegas.png')} alt="JR Villegas" />
  </div>

 <div className="contestantCard">
  <img
    src={img('11-Jeff Christianson.png')}
    alt="Jeff Christianson"
  />
</div>
      
<div className="contestantCard">
  <img src={img('12-Adam Swenson.png')} alt="Adam Swenson" />
</div>

     </div>
        <div style={{ marginTop: '40px' }}>
  <a className="btn" href="/#series">
    ← Back to Outer Points Productions
  </a>
</div>
      </main>
    </>
  );
}
const koTournaments = [
  ['KO 1.1','1.1 Finals - Mike Schultz and Al Holden.png'],
  ['KO 1.2','1.2 Finals - Charlie Wolfe vs Mike Lamere.jpeg'],
  ['KO 1.3','1.3 Finals - Brad Royce and Jason Harlan.jpeg'],
  ['KO 1.4','1.4 Finals - Gretchen Froelich and Nick Sumnicht.png'],
  ['KO 1.5','ko-1-5-7-6-1.png'],
  ['KO 1.6','1.6 Finals - Zander Rasmussen Vs. Derek Tauschek.png'],
  ['KO 2.1','KO 2.1-8-Mike K. Vs Lyle G. (1).jpeg'],
  ['KO 3.0','3.0 Finals - Dan Vs. Grey.png'],
 ['KO 4.0','ko-challenge-4-0-champions.png'],
['KO 4.1','ko-challenge-4-1-champions.png'],
 ['Scotch Couples Finals','scotch-couples-finals.png'],
 ['Ultimate KO 8-Ball','ultimate-ko-8-ball-finals.png'],
  ['Ultimate KO 10-Ball','Ultimate KO 10-Ball Jeremy Fedkenheuer Vs. Patrick Racette.png']
];
function ChampionsHallPage() {
  return (
    <>
      <Header />

      <main
        className="wrap"
        style={{ paddingTop: '60px', paddingBottom: '80px' }}
      >
        <SectionTitle
          eyebrow="Champions Hall"
          title="KO Challenge History, Champions & Big Moments"
        >
          The history of Outer Points Productions competition — champions,
          finalists, unforgettable moments, feature matches, and full event replays.
        </SectionTitle>

<h2 style={{ marginTop: '40px' }}>
  Select A KO Tournament
</h2>

<div className="koTournamentGrid">
  {koTournaments.map(([name,p]) =>
    <div
      className="koTournamentCard"
      key={name}
    >
      <img src={img(p)} alt={name} />
      <h3>{name}</h3>
    </div>
  )}
</div>

        <div style={{ marginTop: '50px' }}>
          <a className="btn" href="/#series">
            ← Back to Outer Points Productions
          </a>
        </div>

      </main>
    </>
  );
}
function App(){
 const [fargoInput, setFargoInput] = useState('');
 const [previewPayment, setPreviewPayment] = useState('unavailable');
 const [requestForm, setRequestForm] = useState({
  name: '',
  email: '',
  fargo: '',
  game: '',
  format: '',
  fargoRange: '',
  fieldSize: '',
  location: '',
  notes: ''
});
  useEffect(() => {
  if (window.location.pathname.includes('badger-ko-signup')) {
    setTimeout(() => {
      document
        .getElementById('badger-ko-signup')
        ?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  }

  if (window.location.hash === '#series') {
    setTimeout(() => {
      document
        .getElementById('series')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 500);
  }
}, []);
  if (window.location.pathname.replace(/\/$/, '') === '/race-for-the-jersey') {
    return (
      <main className="wrap" style={{ padding: '60px 20px' }}>
       <header
  style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
    alignItems: 'center',
    gap: '24px',
    padding: 'clamp(20px, 4vw, 48px)',
    marginBottom: '28px',
    borderTop: '5px solid #e3212b',
    borderRadius: '18px',
    background: 'radial-gradient(ellipse at top right, #5c0b13, #101010 65%)',
    color: '#fff',
  }}
>
    <div style={{ textAlign: 'center' }}>
    <img
      src="/assets/badger-ko-logo.png"
      alt="Badger KO logo"
      style={{
        display: 'block',
        width: '220px',
        maxWidth: '100%',
        height: 'auto',
        margin: '0 auto',
      }}
    />
    <p style={{ color: '#ff6b72', fontWeight: 800, letterSpacing: '0.12em' }}>
      OUTER POINTS PRODUCTIONS PRESENTS
    </p>
    <h1 style={{ fontSize: 'clamp(2.3rem, 6vw, 4.5rem)', lineHeight: 1, margin: '12px 0' }}>
      Race for the Jersey
    </h1>
    <p>Make your picks. Watch the action. Earn your points. Wear the victory.</p>
  </div>

  <figure style={{ margin: 0 }}>
    <img
      src="/assets/badger-ko-prize-jersey.png"
      style={{
  display: 'block',
  width: '90%',
  maxWidth: '760px',
  height: 'auto',
  maxHeight: 'none',
  aspectRatio: 'auto',
  objectFit: 'contain',
  margin: '0 auto',
  borderRadius: '12px',
}}
    />
    <figcaption style={{ marginTop: '12px' }}>
      <strong>First Prize: Your Own Personalized Badger KO Jersey</strong>
      <br />
      <small>“Little Cheddar” is the sample name. The winner gets their own.</small>
    </figcaption>
  </figure>
</header>
                <p>Public registration is closed. The private test form saves only to the test database.</p>
       <section aria-labelledby="race-rules-heading">
  <h2 id="race-rules-heading">How Race for the Jersey works</h2>
  <p>Rules preview — registration is not open.</p>
  <ul>
    <li>One-time entry: $10. Registration closes before the Final 32.</li>
    <li>Starting at the Final 32, pick the winner of every remaining match on both sides of the bracket, streamed or not.</li>
    <li>Earn 2 points for a correct pick and 0 for a wrong or missed pick. Picks lock when the match starts.</li>
    <li>Earn 1 bonus point per livestream check-in, with two check-in opportunities per streamed match.</li>
    <li>First prize: a personalized Badger KO jersey.</li>
  </ul>
</section>
       <p>{supabase ? 'Test signup settings loaded.' : 'Test signup settings missing.'}</p>
       {supabase &&
  window.location.hostname ===
    'badger-ko-si-git-19077d-outerpointsproductions-designs-projects.vercel.app' && (
    <section aria-labelledby="preview-matches-heading">
      <h2 id="preview-matches-heading">Final 32 — Test Matchups</h2>
      <p>Private preview. Picks aren’t open yet.</p>

      <button type="button" onClick={async (event) => {
        const output = event.currentTarget.nextElementSibling;
        output.textContent = 'Loading test matches…';

        const { data, error } = await supabase
          .from('preview_matches')
          .select('match_number,player_one,player_one_fargo,player_two,player_two_fargo,is_streamed,test_winner_side')
          .in('match_number', [82, 83, 84, 85])
          .order('match_number');

        if (error || !data?.length) {
          output.textContent =
            'No test matches loaded. Open your test sign-in link and try again.';
          return;
        }
const { data: savedPicks, error: picksError } = await supabase
  .from('preview_picks')
  .select('match_number,picked_side')
  .in('match_number', [82, 83, 84, 85]);

const picksByMatch = new Map(
  (savedPicks ?? []).map(({ match_number, picked_side }) => [
    match_number,
    picked_side,
  ])
);
        const list = document.createElement('ul');
     let totalPoints = 0;
        for (const match of data) {
          const item = document.createElement('li');
          const streamLabel = match.is_streamed
            ? 'Streaming Table'
            : 'Non-streamed test case';
          item.textContent =
            `Match ${match.match_number} — ${match.player_one} (${match.player_one_fargo}) ` +
            `vs. ${match.player_two} (${match.player_two_fargo}) · ${streamLabel}`;
         const choices = document.createElement('div');
const status = document.createElement('p');
status.setAttribute('role', 'status');

const buttons = [match.player_one, match.player_two].map((player, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = `Pick ${player}`;

  button.onclick = async () => {
    buttons.forEach((choice) => { choice.disabled = true; });
    status.textContent = 'Saving test pick…';

    try {
      const { error } = await supabase.rpc('save_preview_pick', {
        p_match: match.match_number,
        p_side: index + 1,
      });

      status.textContent = error
        ? error.message
        : `Test pick saved: ${player}`;
    } catch {
      status.textContent = 'Could not save the test pick. Please try again.';
    } finally {
      buttons.forEach((choice) => { choice.disabled = false; });
    }
  };

  choices.append(button);
  return button;
});

const myPick = document.createElement('p');
const side = picksByMatch.get(match.match_number);
const savedPlayer = side === 1 ? match.player_one
  : side === 2 ? match.player_two
  : 'No pick saved';
if (match.test_winner_side != null && side === match.test_winner_side) {
  totalPoints += 2;
}
const testResult = match.test_winner_side == null
  ? 'Awaiting result'
  : `Simulated result: ${side === match.test_winner_side ? 2 : 0} points`;

myPick.textContent = picksError
  ? 'My Picks: Could not load your saved pick.'
  : `My Picks: ${savedPlayer} — ${testResult}`;

item.append(myPick, choices, status);
          list.append(item);
        }
        const total = document.createElement('p');
total.textContent = picksError
  ? 'My Total: Could not load your saved picks.'
  : `My Total: ${totalPoints} ${totalPoints === 1 ? 'point' : 'points'}`;
output.replaceChildren(total, list);
      }}>
        Load test matches
      </button>
      <div aria-live="polite" />
     <button
  type="button"
  onClick={async (event) => {
    const button = event.currentTarget;
    const output = button.nextElementSibling;

    button.disabled = true;
    output.textContent = 'Loading test leaderboard…';

    try {
      const { data, error, status } = await supabase.rpc('get_preview_leaderboard');

if (status === 401) {
  output.textContent = 'Sign in to view the test leaderboard.';
  return;
}

if (error) throw error;

      if (!data?.length) {
        output.textContent =
          'Sign in with your registered test account to see the leaderboard.';
        return;
      }

      const list = document.createElement('ul');
      for (const row of data) {
        const item = document.createElement('li');
        item.textContent = `Place ${row.place} — ${row.display_name} — ${row.points} points`;
        list.append(item);
      }
      output.replaceChildren(list);
    } catch {
      output.textContent =
        'Could not load the test leaderboard. Check that you’re signed in and try again.';
    } finally {
      button.disabled = false;
    }
  }}
>
  Load test leaderboard
</button>
<div aria-live="polite" />
    </section>
  )}
       {import.meta.env.VITE_SUPABASE_URL &&
  supabase &&
  window.location.hostname ===
    'badger-ko-si-git-19077d-outerpointsproductions-designs-projects.vercel.app' && (
    <form onSubmit={async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
const formData = new FormData(form);
  const email = String(formData.get('testEmail') ?? '').trim();
  const token = String(formData.get('testCode') ?? '').trim();

  if (event.nativeEvent.submitter?.value === 'verify') {
    if (!token) {
      window.alert('Enter the code from your email.');
      return;
    }

    const { error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: 'email',
    });
   if (!error) {
  form.elements.namedItem('testCode').value = '';
}

    window.alert(error
      ? error.message
      : 'Signed in. Tap Load test matches.');
    return;
  }

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: false },
  });

  window.alert(error
    ? error.message
    : 'Check your inbox for the test sign-in code.');
}}>
  <label>
    Team test email{' '}
    <input name="testEmail" type="email" autoComplete="email" required />
  </label>{' '}
  <button type="submit" value="send">Send test sign-in code</button>{' '}
  <label>
    Email code{' '}
    <input name="testCode" type="text" inputMode="numeric" autoComplete="one-time-code" />
  </label>{' '}
  <button type="submit" value="verify">Verify and sign in</button>
</form>
  )}
       {supabase &&
  window.location.hostname ===
    'badger-ko-si-git-19077d-outerpointsproductions-designs-projects.vercel.app' && (
    <form onSubmit={async (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const fields = new FormData(form);
  const first = String(fields.get('firstName') || '').trim();
  const last = String(fields.get('lastName') || '').trim();
  const display = String(fields.get('displayName') || '').trim();
  const paymentMethod = String(fields.get('paymentMethod') || '');
  const paymentPhone = String(fields.get('paymentPhone') || '')
    .trim()
    .replace(/[\s().-]/g, '');

  if (!first || !last || !display || !fields.has('testAck')) {
    window.alert('Fill in all three names and check the test registration box.');
    return;
  }

  if (
    !['PayPal', 'Venmo', 'Cash App', 'Zelle'].includes(paymentMethod) ||
    !/^\+?[0-9]{10,15}$/.test(paymentPhone) ||
    !fields.has('paymentTextConsent')
  ) {
    window.alert('Choose a payment method, enter a valid phone number, and check the box to receive a text.');
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;

  try {
    const { data, error: authError } = await supabase.auth.getUser();

    if (authError || !data?.user) {
      window.alert('Sign in with your test email and code first.');
      return;
    }

    const { error } = await supabase.from('race_jersey_registrations').insert({
      user_id: data.user.id,
      first_name: first,
      last_name: last,
      display_name: display,
      rules_version: 'launch-test-v1',
      rules_accepted_at: new Date().toISOString(),
      payment_method: paymentMethod,
      payment_phone: paymentPhone,
      payment_text_consent_at: new Date().toISOString(),
    });

    if (error) {
      window.alert(
        error.code === '23505'
          ? 'This test account already has a registration. No new payment request was saved.'
          : `Could not save the test registration. Supabase error code: ${error.code || 'unknown'}.`
      );
      return;
    }

    form.reset();
    window.alert('Test payment request saved. No money was collected and no text was sent.');
  } finally {
    button.disabled = false;
  }
}}>
  <p><label>Test first name <input name="firstName" required /></label></p>
  <p><label>Test last name <input name="lastName" required /></label></p>
  <p><label>Test display name <input name="displayName" required /></label></p>

  <p>
    <label>
      <input type="checkbox" name="testAck" required />
      {' '}This is a test registration
    </label>
  </p>

  <p>
    <label>
      Preferred payment method for the $10 entry fee{' '}
      <select name="paymentMethod" defaultValue="" required>
        <option value="" disabled>Choose a payment method</option>
        <option value="PayPal">PayPal</option>
        <option value="Venmo">Venmo</option>
        <option value="Cash App">Cash App</option>
        <option value="Zelle">Zelle</option>
      </select>
    </label>
  </p>

  <p>
    <label>
      Phone number for payment instructions{' '}
      <input name="paymentPhone" type="tel" autoComplete="tel" required />
    </label>
  </p>

  <p>
    <label>
      <input type="checkbox" name="paymentTextConsent" required />
      {' '}I agree to receive a text from Outer Points Productions with
      payment instructions for Race for the Jersey.
    </label>
  </p>

  <button type="submit">Save test registration</button>
</form>
  )}
        {(
  window.location.hostname === 'www.outerpointsproductions.com' ||
  window.location.hostname ===
    'badger-ko-si-git-19077d-outerpointsproductions-designs-projects.vercel.app'
) &&
  import.meta.env.VITE_RACE_JERSEY_REGISTRATION_OPEN === 'true' &&
  supabase && (
    <form
      aria-labelledby="race-registration-heading"
      onSubmit={async (event) => {
        event.preventDefault();

        const form = event.currentTarget;
        const button = event.nativeEvent.submitter;
        const action = button?.value || 'register';
        const fields = new FormData(form);
        const emailInput = form.elements.namedItem('email');
        const email = emailInput.value.trim().toLowerCase();

        if (!emailInput.reportValidity()) return;
        if (button) button.disabled = true;

        const status = form.querySelector('[role="status"]');

        try {
          if (action === 'send') {
            const { error } = await supabase.auth.signInWithOtp({
              email,
              options: { shouldCreateUser: true },
            });
            status.textContent = error
              ? 'Could not send a code. Please try again shortly.'
              : 'Check your inbox for your sign-in code.';
            return;
          }

          if (action === 'verify') {
            const token = String(fields.get('emailCode') ?? '').trim();
            if (!token) {
              status.textContent = 'Enter the code from your email.';
              return;
            }

            const { error } = await supabase.auth.verifyOtp({
              email,
              token,
              type: 'email',
            });
            status.textContent = error
              ? 'That code could not be verified. Request a new code and try again.'
              : 'Email verified. Complete the form and click Register.';
            return;
          }

          const firstName = String(fields.get('firstName') ?? '').trim();
          const lastName = String(fields.get('lastName') ?? '').trim();
          const displayName = String(fields.get('displayName') ?? '').trim();
          const method = String(fields.get('paymentMethod') ?? '');
          const phone = String(fields.get('paymentPhone') ?? '')
            .trim()
            .replace(/[\s().-]/g, '');

          if (
            !firstName || !lastName || !displayName ||
            !['PayPal', 'Venmo', 'Cash App', 'Zelle'].includes(method) ||
            !/^\+?[0-9]{10,15}$/.test(phone) ||
            !fields.has('rulesAccepted') ||
            !fields.has('paymentTextConsent')
          ) {
            status.textContent =
              'Complete all fields, enter a valid phone number, and check both boxes.';
            return;
          }

          const { data, error: authError } = await supabase.auth.getUser();
          if (authError || data?.user?.email?.toLowerCase() !== email) {
            status.textContent = 'Verify the code for this email before registering.';
            return;
          }

          const acceptedAt = new Date().toISOString();
          const { error } = await supabase.from('race_jersey_registrations').insert({
            user_id: data.user.id,
            first_name: firstName,
            last_name: lastName,
            display_name: displayName,
            rules_version: 'public-v1',
            rules_accepted_at: acceptedAt,
            payment_method: method,
            payment_phone: phone,
            payment_text_consent_at: acceptedAt,
          });

          if (error) {
            status.textContent = error.code === '23505'
              ? 'You already have a registration. Your original payment request is still on file.'
              : 'Could not save your registration. Please try again later.';
            return;
          }

          form.reset();
          status.textContent =
            'Registration saved. Outer Points Productions will text you the $10 payment instructions for the method you chose.';
        } catch {
          status.textContent = 'Something went wrong. Please try again.';
        } finally {
          if (button) button.disabled = false;
        }
      }}
    >
      <h2 id="race-registration-heading">Viewer registration</h2>
      <p>One-time entry fee of $10. We’ll text you payment instructions.</p>

      <p><label>Email address<br />
        <input name="email" type="email" autoComplete="email" required />
      </label></p>
      <button type="submit" value="send" formNoValidate>Send email code</button>

      <p><label>Email code<br />
        <input name="emailCode" inputMode="numeric" autoComplete="one-time-code" />
      </label></p>
      <button type="submit" value="verify" formNoValidate>Verify email</button>

      <p><label>First name<br />
        <input name="firstName" autoComplete="given-name" required />
      </label></p>
      <p><label>Last name<br />
        <input name="lastName" autoComplete="family-name" required />
      </label></p>
      <p><label>Leaderboard name<br />
        <input name="displayName" required />
      </label></p>

      <p><label>Preferred payment method<br />
        <select name="paymentMethod" defaultValue="" required>
          <option value="" disabled>Choose a payment method</option>
          <option value="PayPal">PayPal</option>
          <option value="Venmo">Venmo</option>
          <option value="Cash App">Cash App</option>
          <option value="Zelle">Zelle</option>
        </select>
      </label></p>

      <p><label>Phone number for payment instructions<br />
        <input name="paymentPhone" type="tel" autoComplete="tel" required />
      </label></p>

      <p><label>
        <input type="checkbox" name="rulesAccepted" required />
        {' '}I accept the Race for the Jersey rules above.
      </label></p>
      <p><label>
        <input type="checkbox" name="paymentTextConsent" required />
        {' '}I agree to receive a text from Outer Points Productions with
        payment instructions for Race for the Jersey.
      </label></p>

      <button type="submit" value="register">Register</button>
      <p role="status" />
    </form>
  )}
        <a href="/">Back to Outer Points Productions</a>
      </main>
    );
  }
  if(window.location.pathname === '/breaking-point'){
    return <BreakingPointPage />;
  }
 if(window.location.pathname === '/champions-hall'){
  return <ChampionsHallPage />;
}

  return (
  <>
   <Header />
   
<section className="hero">
 <div className="heroBg"><img src={img('booth.jpg')}/></div><div className="heroShade"/>
 <div
  className="heroContent"
  style={{ transform: 'translateY(-100px)' }}
>
<div style={{
  display: 'flex',
  alignItems: 'center',
  gap: '30px',
  transform: 'translateY(-50px)',
 marginBottom: '-140px'
}}>
  <img
    src={img('opp-12.png')}
    alt="Outer Points Productions"
    style={{ width: '310px', height: 'auto' }}
  />
  <span
  style={{
    color: 'white',
    fontSize: '80px',
    fontWeight: '800',
    lineHeight: '1.2'
  }}
>
  Outer Points
  <br />
  Productions
</span>
</div><div className="pill">Live Pool Streaming • Tournament Media • Wisconsin Billiards</div><h1 style={{ fontSize: 'clamp(36px, 4.5vw, 64px)' }}>Pool Deserves an Even Bigger Stage. OPP Brings it to Life.</h1><p>Outer Points Productions creates professional live streams, player spotlights, tournament graphics, sponsor exposure, and high-energy billiards content for fans, players, venues, and brands.</p><div className="actions"><a className="btn primary" href="https://youtube.com/@outerpointsproductions" target="_blank"><Play size={18}/> Watch on YouTube</a></div></div>
 <div className="heroPanel"><a
  href="/breaking-point"
  aria-label="Enter The Breaking Point Hub"
>
  <img
    src={img('the-breaking-point-20-1.png')}
    alt="The Breaking Point"
  />
</a><h3>
  <span
    style={{
      display: 'block',
      fontSize: '18px',
      fontWeight: '600',
      marginBottom: '2px'
    }}
  >
    Home of
  </span>
  <span
    style={{
      display: 'block',
      fontSize: '32px',
      fontWeight: '800'
    }}
  >
    The Breaking Point™
  </span>
</h3>

<p>
  Original competition series where pool meets pressure, strategy and survival.
</p>

<p
  style={{
    fontSize: '26px',
    fontWeight: '800',
    marginTop: '18px',
    marginBottom: '0'
  }}
>
  11 Episodes — 1 Survivor.
</p>

</div>
</section>
   <section
  className="wrap"
  style={{ paddingTop: '30px', paddingBottom: '30px' }}
>
  <div
    style={{
      background: 'linear-gradient(135deg, rgba(4, 49, 88, 0.96), rgba(3, 17, 31, 0.96))',
      border: '1px solid rgba(74, 195, 255, 0.45)',
      borderRadius: '24px',
      padding: '36px'
    }}
  >
    <p className="eyebrow">ORIGINAL OUTER POINTS COMPETITION</p>

    <h2 style={{ marginTop: '14px' }}>Home of the KO Challenge</h2>
<a
  className="btn"
  href="https://youtu.be/2EB3QZ27eQM"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    display: 'inline-flex',
    marginTop: '20px',
    marginBottom: '24px',
    background: '#FF0000',
    borderColor: '#FF0000',
    color: '#FFFFFF'
  }}
>
  Watch The Video
</a>
<div style={{ maxWidth: '950px', marginBottom: 0 }}>
  <p>
    The <strong>KO Challenge Series</strong>, created by <strong>Outer Points Productions in 2023</strong>, 
    offers a completely different approach to the traditional pool tournament format.
  </p>

  <p>
    Built around <strong>single-elimination competition and longer races</strong>, the series gives players 
    the freedom to schedule their own matches around work, family, and busy lifestyles. After each round, 
    the remaining players are redrawn, creating fresh matchups and an unpredictable path to the championship.
  </p>

  <p>
    The KO Challenge Series is designed to make every event feel special, featuring 
    <strong> significant payouts, live-streamed matches, custom jerseys for the finalists, collectible 
    challenge chips for every competitor, and handmade miniature pool table trophies</strong> for its champions.
  </p>

  <p>
    It's competitive pool with a format built around the players—combining 
    <strong> flexibility, high-stakes competition, professional presentation, and a championship experience 
    unlike a traditional tournament.</strong>
   </p>
</div>
</div>
</section>

<section className="stats">{stats.map(([a,b])=><div className="stat" key={a}><b>{a}</b><span>{b}</span></div>)}</section>
<section id="series" className="wrap">
  <SectionTitle eyebrow="Featured Programming" title="A Full Wisconsin Pool Media Network">
    From weekly feature matches to full tournament stories, OPP turns pool events into broadcast-ready entertainment.
  </SectionTitle>
<div className="cards3">
  {eventCards.map(([t, d, p, link]) => {
    const href = link || "#contact";

    return (
<article
  className="feature"
  key={t}
  onClick={() => {
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else if (href.startsWith("/")) {
  window.location.href = href;
} else {
  window.open(href, "_blank");
}
  }}
  style={{ cursor: "pointer" }}
>
<img
  src={img(p)}
  alt={t}
  style={
    t === "KO Challenge 1.7"
      ? {
          objectFit: "contain",
          objectPosition: "center",
          backgroundColor: "#05070a",
          padding: "10px"
        }
      : undefined
  }
/>
        <div>
          <h3>{t}</h3>
          <p>{d}</p>
          <a
           className="btn"
  href={href}
target={
  href.startsWith("#") || href.startsWith("/")
    ? "_self"
    : "_blank"
}
  rel="noopener noreferrer"
  onClick={(e) => e.stopPropagation()}
>
{t === "The Badger KO"
  ? "View Details"
  : t === "Champions Hall"
  ? "Enter The Hall"
  : "Learn more"}
          </a>
        </div>
      </article>
    );
  })}
 <article className="feature">
  <img
  src={img('Scotch Doubles Showdown.jpg')}
  alt="Scotch Doubles Showdown"
  style={{
    width: '100%',
    height: '350px',
    objectFit: 'contain',
    objectPosition: 'top center',
    backgroundColor: '#05070a'
  }}
/>

  <div>
    <h3>Scotch Doubles Showdown</h3>

    <p>
      2-player teams compete in a handicapped 8-ball showdown featuring
      scheduled challenge matches, coaching strategy, and plenty of pressure.
      Sign up your team or view the current team list below.
    </p>

    <div
      style={{
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap',
        marginTop: '18px'
      }}
    >
      <a
        className="btn"
        href="https://docs.google.com/forms/d/e/1FAIpQLScHt9AYhTglyZ-DoHofNUALaXjIlJRPhMz04rt9fBT8d4_KkA/viewform?usp=header"
        target="_blank"
        rel="noopener noreferrer"
      >
        Sign Up
      </a>

      <a
        className="btn"
        href="https://docs.google.com/spreadsheets/d/1ygN0KjCAL3FiwkI4cUjy4p49zaTvZfgmY63cw1bZG7s/edit?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
      >
        View Team List
      </a>
    </div>
  </div>
</article>

<article className="feature">
  <img
    src={img('The Blindside Challenge.png')}
    alt="The Blindside Challenge"
    style={{
      width: '100%',
      height: '350px',
      objectFit: 'contain',
      objectPosition: 'top center',
      backgroundColor: '#05070a'
    }}
  />

  <div>
  <h3>The Blindside Challenge</h3>

  <p>
    You see the terms—but you won’t know your opponent until the envelope
    is opened! 5 Fargo divisions feature 8 active players each, with
    40 competitors battling to remain in the fight. Win and stay. Build your
    streak. The more matches you win, the greater your rewards!
  </p>
</div>
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
        flexWrap: 'wrap',
        marginTop: '18px'
      }}
    >
      <a
        className="btn"
        href="https://docs.google.com/document/d/18X27Lh93hYfDHjllXSxZzzGEl_2YvNNiMVsReJUx4iU/edit?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
      >
        Format & Rules
      </a>
<a
  className="btn"
  href="https://youtube.com/live/ZLZ-Za2iSEM"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    background: '#FF0000',
    borderColor: '#FF0000',
    color: '#FFFFFF'
  }}
>
  Watch Video
</a>
      <a
        className="btn"
        href="https://docs.google.com/forms/d/e/1FAIpQLSd0odFqpTIVPRVRxFcFZq4Hgb2gDoWbsZzP4hug-VllsYTjFg/viewform?usp=header"
        target="_blank"
        rel="noopener noreferrer"
      >
        Sign Up
      </a>
    </div>

</article>
 <article className="feature">
  <img
    src={img('The Badger KO.png')}
    alt="The Badger KO Challenge"
    style={{
      width: '100%',
      height: '350px',
      objectFit: 'contain',
      objectPosition: 'top center',
      backgroundColor: '#05070a'
    }}
  />

  <div>
    <h3>The Badger KO Challenge</h3>

    <p>
      Follow The Badger KO Challenge bracket, current matchups, results,
      and each player's progress through the tournament.
    </p>
  </div>

  <div
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '12px',
      flexWrap: 'wrap',
      marginTop: '18px'
    }}
  >
    <a
      className="btn"
      href="https://digitalpool.com/tournaments/the-badger-ko-10"
      target="_blank"
      rel="noopener noreferrer"
    >
      View Badger Bracket
    </a>
  </div>
</article>
</div>
</section>  
<section className="blueBand">
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '40px',
      flexWrap: 'nowrap'
    }}
  >

<div style={{ flex: '1 1 auto', minWidth: '600px' }}>
      <Trophy />

      <h2>The Breaking Point™</h2>

      <p>
        12 contestants. 1 survivor. Player profiles, original challenges,
        qualifier stories, and episode-driven pool entertainment.
      </p>

      <a
        className="btn"
        href="/breaking-point"
      >
        Enter The Breaking Point Hub
      </a>
    </div>

  <div
  style={{
    flex: '0 0 420px',
    marginLeft: '60px',
    marginRight: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }}
>
      <img
        src={img('the-breaking-point-20-1.png')}
        alt="The Breaking Point"
        style={{
          width: '100%',
          maxWidth: '420px',
          height: 'auto',
          display: 'block',
          marginLeft: 'auto',
          borderRadius: '16px'
        }}
      />
    </div>
     </div>
</section>

<section id="tournament-finder" className="wrap tournamentFinder">
  <SectionTitle
    eyebrow="Tournament Finder"
    title="Find Your Tournament"
  >
    Enter your FargoRate below to see which Outer Points Productions tournaments you qualify for.
  </SectionTitle>

  <div className="fargoFinderBox">
    <label htmlFor="fargoRate">Enter Your FargoRate</label>

    <input
      id="fargoRate"
      type="number"
      min="0"
      max="1000"
      placeholder="Example: 548"
      value={fargoInput}
      onChange={(e) => setFargoInput(e.target.value)}
    />
  </div>

  {fargoInput && (
    <div className="tournamentResults">
      {tournamentOptions
        .filter((tournament) => {
          const fargo = Number(fargoInput);
          return (
            fargo >= tournament.minFargo &&
            fargo <= tournament.maxFargo
          );
        })
        .map((tournament) => (
          <div
            className="tournamentFinderCard"
            key={tournament.name}
          >
            <p className="eyebrow">YOU QUALIFY</p>

            <h3>{tournament.name}</h3>

            <p>{tournament.description}</p>

            <div className="tournamentFargoRange">
              Fargo eligibility: {tournament.minFargo}–{tournament.maxFargo}
            </div>

            {tournament.signup !== '#' && (
              <a
                className="btn"
                href={tournament.signup}
                target="_blank"
                rel="noopener noreferrer"
              >
                Sign Up
              </a>
            )}
          </div>
        ))}
    </div>
  )}
</section>
<section id="tournament-request" className="wrap tournamentRequest">
  <SectionTitle
    eyebrow="Tournament Request"
    title="Have an Idea for a Tournament?"
  >
    Don't see the tournament you're looking for? Tell us what you'd like to play,
    and help shape a future Outer Points Productions event.
  </SectionTitle>

  <div className="tournamentRequestBox">
  <h3>Build Your Tournament Idea</h3>

  <div className="requestFormGrid">

    <input
      type="text"
      placeholder="Your Name"
      value={requestForm.name}
      onChange={(e) =>
        setRequestForm({...requestForm, name: e.target.value})
      }
    />

    <input
      type="email"
      placeholder="Your Email"
      value={requestForm.email}
      onChange={(e) =>
        setRequestForm({...requestForm, email: e.target.value})
      }
    />

    <input
      type="number"
      placeholder="Your FargoRate"
      value={requestForm.fargo}
      onChange={(e) =>
        setRequestForm({...requestForm, fargo: e.target.value})
      }
    />

    <select
      value={requestForm.game}
      onChange={(e) =>
        setRequestForm({...requestForm, game: e.target.value})
      }
    >
      <option value="">Preferred Game</option>
      <option value="8-Ball">8-Ball</option>
      <option value="9-Ball">9-Ball</option>
      <option value="10-Ball">10-Ball</option>
      <option value="Mixed">Mixed</option>
      <option value="Other">Other</option>
    </select>

    <select
      value={requestForm.format}
      onChange={(e) =>
        setRequestForm({...requestForm, format: e.target.value})
      }
    >
      <option value="">Tournament Format</option>
      <option value="Singles">Singles</option>
     <option value="Singles Challenge Match">Single Challenge Match</option>
      <option value="Scotch Doubles">Scotch Doubles</option>
      <option value="Scotch Doubles Challenge Match">Scotch Doubles Challenge Match</option>
      <option value="Team">Team</option>
      <option value="Other">Other</option>
    </select>

    <input
      type="text"
      placeholder="Desired Fargo Cap / Range"
      value={requestForm.fargoRange}
      onChange={(e) =>
        setRequestForm({...requestForm, fargoRange: e.target.value})
      }
    />

  
  </div>

  <textarea
    placeholder="Tell us about the tournament you'd like to see..."
    value={requestForm.notes}
    onChange={(e) =>
      setRequestForm({...requestForm, notes: e.target.value})
    }
  />

  <button
    className="btn"
    type="button"
    onClick={() => {
      const subject = encodeURIComponent('OPP Tournament Request');

      const body = encodeURIComponent(
`TOURNAMENT REQUEST

Name: ${requestForm.name}
Email: ${requestForm.email}
FargoRate: ${requestForm.fargo}

Preferred Game: ${requestForm.game}
Format: ${requestForm.format}
Desired Fargo Cap / Range: ${requestForm.fargoRange}

Tournament Idea:
${requestForm.notes}`
      );

      window.location.href =
        `mailto:outerpointsproductions@gmail.com?subject=${subject}&body=${body}`;
    }}
  >
    Submit Tournament Request
  </button>
</div>
</section>
<section
  id="badger-ko-signup"
  className="signupSec"
  style={{
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1.45fr) minmax(360px, 0.85fr)',
    gap: '28px',
    alignItems: 'start'
  }}
>
  <div className="signupArt">
  <img src={img('KO Challenge 1.7 flyer.png')} />
</div>
<div
  id="badger-details"
  className="signupCard"
  style={{
    height: 'auto',
    maxHeight: 'none',
    overflow: 'visible'
  }}
>
    <p className="eyebrow">Player Registration</p>
    <h2>KO Challenge 1.7 Signup</h2>
    <p className="signupIntro">550 Fargo and under. $265 entry with an optional $50 side pot. Your spot is not reserved and your name will not appear on the official player list until payment is received and verified. Entries will be sent to Outer Points Productions.</p>
 <div
  style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
    gap: '12px',
    width: '100%'
  }}
>
  <a
    className="btn"
    href="https://docs.google.com/document/d/1neCoYKP2Ke5nUsg1zoJo8XyRQTDj8HalkB0mYXpMi5w/edit?usp=sharing"
    target="_blank"
    rel="noopener noreferrer"
    style={{
      width: '100%',
      minHeight: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      boxSizing: 'border-box'
    }}
  >
    View Full Format & Rules
  </a>

  <a
    className="btn"
    href="https://docs.google.com/spreadsheets/d/e/2PACX-1vQRIWc70ZZHNDdgSH5X5SbpoEs4sFTHpt7dmA3BHPVcK3qhrlLIQ-oHfTviAcvUCIzDCHsHYfVqJq2i/pubhtml?gid=1568120252&single=true"
    target="_blank"
    rel="noopener noreferrer"
    style={{
      width: '100%',
      minHeight: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      boxSizing: 'border-box'
    }}
  >
    View Current Player List
  </a>

  <a
    className="btn"
href="https://docs.google.com/forms/d/e/1FAIpQLSdebg7hGoEzyjwunxdWo7cWCVCMWy32b5lqquuSw94F_FdgtA/viewform"
    target="_blank"
    rel="noopener noreferrer"
    style={{
      width: '100%',
      minHeight: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      boxSizing: 'border-box'
    }}
  >
Register for KO Challenge 1.7
  </a>

  <details
  style={{
    width: '100%',
    position: 'relative'
  }}
>
  <summary
    style={{
      width: '100%',
      minHeight: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      boxSizing: 'border-box',
      padding: '14px 18px',
      borderRadius: '999px',
      background: '#22c55e',
      border: '2px solid #86efac',
      color: '#07140b',
      fontWeight: '800',
      cursor: 'pointer',
      listStyle: 'none'
    }}
  >
    Pay Entry Fee
  </summary>

  <div
    style={{
      position: 'absolute',
      top: '74px',
      right: '0',
      width: '270px',
      padding: '16px',
      borderRadius: '18px',
      background: '#111827',
      border: '1px solid #3b82f6',
      boxShadow: '0 12px 30px rgba(0,0,0,.55)',
      display: 'grid',
      gap: '10px',
      zIndex: '100'
    }}
  >
    <a
      className="btn"
      href="https://cash.app/pay/link/j6y9tskt"
      target="_blank"
      rel="noopener noreferrer"
    >
      Pay With Cash App
    </a>

    <a
      className="btn"
      href="https://venmo.com/u/Dale-Lorenz-2"
      target="_blank"
      rel="noopener noreferrer"
    >
      Pay With Venmo
    </a>

    <a
      className="btn"
      href="https://paypal.me/lilcheddar/273"
      target="_blank"
      rel="noopener noreferrer"
    >
      Pay With PayPal
    </a>

    <div
      style={{
        padding: '13px',
        borderRadius: '999px',
        background: '#27272a',
        border: '1px solid #52525b',
        color: 'white',
        fontWeight: '800',
        textAlign: 'center'
      }}
    >
      Zelle: 920-254-3753
    </div>
  </div>
</details>
</div>



</div>

   <div className="rulesBox">

  <h2>KO Challenge 1.7 Information Center</h2>

  <h3>Tournament Overview</h3>
  <ul>
    <li>64 Player Field</li>
    <li>550 Fargo & Under</li>
    <li>$265 Entry Fee</li>
    <li>Double Elimination Format</li>
    <li>Schedule Your Own Match Date & Time Within a 2 Week Period</li>
    <li>Optional Side Pot Available</li>
    <li>Top 8 Players Receive Jerseys</li>
    <li>Final 16 Live Streamed at The Varsity Club</li>
    <li>$4,000 Champion Prize with a Full Field</li>
  </ul>

  <h3>Match Format</h3>
  <ul>
    <li>Best 2 out of 3 Sets</li>
    <li>Alternate Breaks</li>
  </ul>

  <h3>Set Format</h3>
  <ul>
    <li>Set 1 - 9-Ball - Race to 5</li>
    <li>Set 2 - 8-Ball - Race to 3</li>
    <li>Set 3 - 10-Ball - Race to 4</li>
  </ul>

  <h3>Handicap System</h3>
  <p>
    One game spot is awarded for every 60 Fargo points difference.
    The higher Fargo rated player must win 1 extra game per spot per set.
  </p>

 <h3>Awards & Prizes</h3>
<ul>
  <li>$4,000 Champion Prize with a Full Field</li>
  <li>Custom Jerseys for the Top 8 Players</li>
  <li>Additional Awards Announced Throughout the Event</li>
</ul>
  <h3>Match Scheduling</h3>
  <p>
    Players are responsible for scheduling their own matches with their opponents.
    Matches must be completed within the required round deadlines.
  </p>

  <h3>Live Stream Finals</h3>
  <p>
    The Final 16 players will advance to the live streamed championship stages
    at The Varsity Club in Oshkosh, Wisconsin.
  </p>

  <h3>Official Rules</h3>
  <p>
    For the complete rulebook and tournament policies, click the
    "View Full Format & Rules" button to the left.
  </p>

</div>


     
  
     

</section>
 


<section id="sponsors" className="sponsorSec">
 <div
  style={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '30px',
    flexWrap: 'wrap'
  }}
>
  <SectionTitle
    eyebrow="Sponsor Network"
    title="Brands Backing Wisconsin Pool"
  >
    Click on the sponsor logo to visit their website or Facebook page.
  </SectionTitle>

  <a
    href="https://docs.google.com/forms/d/e/1FAIpQLSc2W8scgGKbF8DTgSsnGvJ1t3RfrWYCIyhO977SQmLI34ylnQ/viewform?usp=publish-editor"
    target="_blank"
    rel="noopener noreferrer"
    style={{
      display: 'inline-block',
      padding: '16px 26px',
      borderRadius: '999px',
      background: '#22c55e',
      color: '#07140b',
      border: '2px solid #86efac',
      fontWeight: '800',
      textDecoration: 'none',
      whiteSpace: 'nowrap'
    }}
  >
    Become a Sponsor of OPP
  </a>
</div>
  <div className="sponsorGrid">
    {sponsors.map(([n,p,link]) =>
      <div
        className="sponsor"
        key={n}
        onClick={() => link && window.open(link, '_blank')}
        style={{ cursor: link ? 'pointer' : 'default' }}
      >
        <img
  src={img(p)}
  alt={n}
  style={{
    width: '100%',
    height: '220px',
    objectFit: 'contain'
  }}
/>
        <span>{n}</span>
      </div>
    )}
  </div>
</section>
<section id="merchandise" className="wrap merchandiseSection">
  <SectionTitle
    eyebrow="OPP Merchandise"
    title="Rep the Stream. Support Wisconsin Pool."
  >
    Official Outer Points Productions gear, event merchandise, and limited-edition apparel.
  </SectionTitle>

  <div className="merchGrid">

   <div className="merchCard">
  <img
    className="merchProductImage"
    src={img('OPP Jersey.png')}
    alt="Personalized Outer Points Productions Jersey"
  />

  <h3>Personalized OPP Jersey</h3>

  <div className="merchPrice">
    $70.00
    <span> + $5.00 shipping</span>
  </div>

  <p>
    Get your own personalized Outer Points Productions jersey with your name
    added to the back.
  </p>

  <a
    className="btn"
    href="mailto:outerpointsproductions@gmail.com?subject=OPP Personalized Jersey Order"
  >
    Order Your Jersey
  </a>
</div>

   <div className="merchCard">
  <div
    className="merchImagePlaceholder"
    style={{ padding: 0, overflow: 'hidden' }}
  >
    <img
      src={img('Badger Jersey.png')}
      alt="Official Badger KO Jersey"
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        display: 'block'
      }}
    />
  </div>

  <h3>Badger KO Jersey</h3>

  <p>
    Official personalized Badger KO jersey. Available in sizes Medium
    through 8X with your choice of a Pro or Polo collar and your name
    added to the jersey.
  </p>

  <p>
    <strong>
      Badger KO Players: $60<br />
      General Public: $70<br />
      Shipping: $10
    </strong>
  </p>

  <a
    className="btn"
    href="https://docs.google.com/forms/d/e/1FAIpQLSctMCIAcYAx3goN6LjEWaMpUeNBzATabFKCSNuovzpdZCICZA/viewform?usp=publish-editor"
    target="_blank"
    rel="noopener noreferrer"
  >
    Order Your Jersey
  </a>
</div>

    <div className="merchCard">
      <div className="merchImagePlaceholder">
        Product Image
      </div>
      <h3>The Breaking Point Merchandise</h3>
      <p>Official gear from The Breaking Point.</p>
      <button className="btn" type="button">
        Coming Soon
      </button>
    </div>

  </div>
</section>
<section id="media" className="wrap">
  <SectionTitle
    eyebrow="Media Center"
    title="The Production Behind The Game"
  >
    Show sponsors and venues what OPP production looks like.
  </SectionTitle>
 <div className="mediaGallery">
  {gallery.map(([title,p]) =>
    <div className="mediaGalleryCard" key={title}>
      <img src={img(p)} alt={title} />
      <span>{title}</span>
    </div>
  )}
</div>
</section>

<section id="contact" className="contact">
  <img src={img('opp-12.png')} />

  <div>
    <p className="eyebrow">Book Outer Points Productions</p>

    <h2>Bring Your Match to the OPP Stream</h2>

    <p>
      Outer Points Productions operates from a permanent live-stream production booth
      at The Varsity Club in Oshkosh, Wisconsin.
    </p>

    <p>
      Featured matches, tournaments, special events, and original OPP productions —
      professionally produced and streamed live.
    </p>

    <div className="actions">
      <a
        className="btn primary"
        href="mailto:outerpointsproductions@gmail.com"
      >
        <Mail size={20} />
        Email OPP
      </a>

    </div>
  </div>
</section>
<div
  style={{
    display: 'flex',
    justifyContent: 'center',
    padding: '40px 20px'
  }}
>
 <button
  className="btn"
  type="button"
  onClick={() =>
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }
  style={{
    backgroundColor: '#22c55e',
    color: '#ffffff',
    border: '2px solid #4ade80'
  }}
>
  ↑ Back to the Top
</button>
</div>
 <footer><span>Outer Points Productions</span><span>Live pool streaming • tournament media • Wisconsin billiards</span></footer></>);
}
createRoot(document.getElementById('root')).render(<App/>);
