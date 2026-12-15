import { Link, useLocation } from 'react-router-dom';
import '../styles/welcome.css';

const STARS = [
  { top: '8%', left: '6%', size: 3, delay: '0s' },
  { top: '14%', left: '12%', size: 5, delay: '0.6s' },
  { top: '6%', left: '20%', size: 2, delay: '1.2s' },
  { top: '19%', left: '26%', size: 4, delay: '0.3s' },
  { top: '11%', left: '34%', size: 2, delay: '1.8s' },
  { top: '24%', left: '41%', size: 3, delay: '0.9s' },
  { top: '9%', left: '49%', size: 5, delay: '1.4s' },
  { top: '17%', left: '57%', size: 2, delay: '0.4s' },
  { top: '7%', left: '66%', size: 4, delay: '2.1s' },
  { top: '22%', left: '74%', size: 3, delay: '0.7s' },
  { top: '13%', left: '83%', size: 5, delay: '1.5s' },
  { top: '26%', left: '91%', size: 2, delay: '0.2s' },
  { top: '31%', left: '15%', size: 2, delay: '1.1s' },
  { top: '29%', left: '63%', size: 3, delay: '1.9s' },
  { top: '35%', left: '87%', size: 3, delay: '0.8s' },
];

export function Welcome() {
  const location = useLocation();
  const state = location.state as { name?: string; email?: string } | null;
  const displayName = state?.name || 'Guest';

  return (
    <div className="welcome-page">
      <div className="welcome-stars" aria-hidden="true">
        {STARS.map((star, index) => (
          <span
            key={index}
            className="welcome-star"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      <nav className="welcome-nav" aria-label="Primary">
        <div className="welcome-nav-links">
          <Link to="/login" className="welcome-nav-logout">
            Log Out
          </Link>
        </div>
      </nav>

      <header className="welcome-hero">
        <h1 className="welcome-title">Welcome</h1>
        <p className="welcome-subtitle">to the world of magical nature</p>
        <p className="welcome-user-name">{displayName}</p>
        {state?.email && <p className="welcome-user-email">{state.email}</p>}
      </header>

      <div className="welcome-landscape" aria-hidden="true">
        <svg viewBox="0 0 1440 460" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cloudGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#f5cbb4" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="midMountain" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#263663" />
              <stop offset="65%" stopColor="#8c697f" />
              <stop offset="100%" stopColor="#f2bba1" />
            </linearGradient>
            <linearGradient id="leftCliff" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f3c68" />
              <stop offset="100%" stopColor="#0a224a" />
            </linearGradient>
            <linearGradient id="leftHighlight" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbd0bb" />
              <stop offset="100%" stopColor="#d98780" />
            </linearGradient>
            <linearGradient id="rightSlope" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b2654" />
              <stop offset="55%" stopColor="#134572" />
              <stop offset="100%" stopColor="#081a42" />
            </linearGradient>
            <linearGradient id="waterGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#071940" />
              <stop offset="55%" stopColor="#1a6c8e" />
              <stop offset="100%" stopColor="#56d2dc" />
            </linearGradient>
          </defs>

          {/* Soft Clouds */}
          <path
            d="M40,140 Q120,65 230,100 Q320,55 430,115 Q510,100 570,155 L40,185 Z"
            fill="url(#cloudGrad)"
          />
          <path
            d="M840,155 Q930,90 1040,115 Q1135,50 1255,105 Q1345,75 1420,145 L840,195 Z"
            fill="url(#cloudGrad)"
          />

          {/* Distant Central Mountain */}
          <path
            d="M280,260 Q460,185 575,140 Q665,105 745,135 Q875,180 1050,245 L1050,360 L280,360 Z"
            fill="url(#midMountain)"
          />

          {/* Sunlit Left Mountain Ridge */}
          <path
            d="M0,105 L280,205 L560,340 L0,360 Z"
            fill="url(#leftHighlight)"
          />
          <path
            d="M0,105 L140,210 L175,175 L235,280 L285,240 L485,345 L0,360 Z"
            fill="url(#leftCliff)"
          />

          {/* Right Mountain Slope */}
          <path
            d="M660,360 Q980,265 1440,85 L1440,380 L660,380 Z"
            fill="url(#rightSlope)"
          />

          {/* Foreground Valley & Water */}
          <rect x="0" y="355" width="1440" height="105" fill="url(#waterGlow)" />

          {/* Pine Tree Silhouettes */}
          <g fill="#0a2048" opacity="0.9">
            <polygon points="45,355 58,315 71,355" />
            <polygon points="75,355 90,305 105,355" />
            <polygon points="110,355 123,320 136,355" />
            <polygon points="1220,355 1235,310 1250,355" />
            <polygon points="1258,355 1275,298 1292,355" />
            <polygon points="1300,355 1315,315 1330,355" />
            <polygon points="1340,355 1356,305 1372,355" />
          </g>
        </svg>
      </div>
    </div>
  );
}
