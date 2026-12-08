
// ==========================================
// BCS STORMWATER GIS PROJECT
// Application Header Component
// ==========================================

import { APP_CONFIG } from "../config/mapConfig";

function Header() {
  return (
    <header>
      <h1>{APP_CONFIG.title}</h1>
      <p>{APP_CONFIG.subtitle}</p>
    </header>
  );
}

export default Header;
