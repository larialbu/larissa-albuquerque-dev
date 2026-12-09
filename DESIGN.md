# Design System — Bauhaus × Space Age × Dopamine Minimalist

## Direction
Full-site portfolio architecture uniting **Weimar/Dessau Bauhaus constructivism** (Kandinsky's primary geometric triad: Klein Blue Circle `●`, Vermilion Square `■`, Marigold Triangle `▲`, asymmetric poster grids, `1.5px solid #111318` structural hairlines), **1968 Space Age industrial materiality** (centered floating porcelain capsule navbar, recessed ABS/porcelain porthole bezel around the hero portrait, sunken segmented track switches, instrument-deck modal headers), and **Dopamine Minimalist color-blocking** (saturated joyful color planes balanced by calm Gallery Chalk `#F6F5F0` breathing space).

## Core Tokens (`src/styles/redesign.css`)
- **Ground & Surfaces:** `#F6F5F0` (Gallery Chalk) · `#EBE8DE` (Recessed Track Soft) · `#FFFFFF` (Porcelain Pods)
- **Ink & Structural Lines:** `#111318` (Primary Ink & `1.5px` structural rules) · `#454B58` (Muted) · `#626977` (Faint)
- **Bauhaus / Dopamine Palette:**
  - **Klein Blue (`●`):** `#1A4BFF` / Soft `#EAF0FF` (Primary capsule CTAs, Experience pod, active roadmap & tabs, focus rings)
  - **Vermilion (`■`):** `#FF4D2A` / Text-safe `#C43013` / Soft `#FFF0EC` (Hero period & corner arch, Academic icon well, modal close hover)
  - **Marigold Yellow (`▲`):** `#FFD23F` / Soft `#FFF4CC` (Space Age hero chamber, Academic & Contact chambers, language switch, ticket coupons, `::selection`)
  - **Mint Signal:** `#00A86B` / Soft `#E5F8F0` (Live hardware LEDs & completed roadmap states)

## Typography (`index.html`)
- **Display:** `Bricolage Grotesque` (600, 700, 800) — tight tracking (`-0.02em` to `-0.035em`), balanced headings
- **Body:** `Manrope` (400, 500, 600, 700) — clean 65ch measure
- **Data / Coordinates:** `JetBrains Mono` (`font-variant-numeric: tabular-nums`)

## Surface & Component Coverage
Every view, drawer, and popup shares one unified stylesheet ([src/styles/redesign.css](file:///Users/larissaalbuquerque/Documents/LARISSA/larissa-albuquerque-dev/src/styles/redesign.css)):
1. **Centered Floating Space Age Capsule Navbar** ([Nav.tsx](file:///Users/larissaalbuquerque/Documents/LARISSA/larissa-albuquerque-dev/src/components/organisms/Nav.tsx))
2. **Open Unboxed Editorial Hero + Space Age Dome-Arch Sculpture + Bauhaus Triad Marquee + Editorial Dossier Modal** ([Sobre.tsx](file:///Users/larissaalbuquerque/Documents/LARISSA/larissa-albuquerque-dev/src/components/sections/Sobre.tsx))
3. **Color-Blocked Bento Pods & Recessed Track Study Roadmap** ([Experiencia.tsx](file:///Users/larissaalbuquerque/Documents/LARISSA/larissa-albuquerque-dev/src/components/sections/Experiencia.tsx), [Academico.tsx](file:///Users/larissaalbuquerque/Documents/LARISSA/larissa-albuquerque-dev/src/components/sections/Academico.tsx), [HardSkills.tsx](file:///Users/larissaalbuquerque/Documents/LARISSA/larissa-albuquerque-dev/src/components/sections/HardSkills.tsx))
4. **Instrument-Deck Universal Modal Shell** ([Modal.tsx](file:///Users/larissaalbuquerque/Documents/LARISSA/larissa-albuquerque-dev/src/components/organisms/Modal.tsx))
5. **Interactive Storefront, Quick-View, Floating Bag & Slide-Over Drawer** ([Produtos.tsx](file:///Users/larissaalbuquerque/Documents/LARISSA/larissa-albuquerque-dev/src/components/sections/Produtos.tsx))
6. **Communities, Ambassadors, Media Kit Reels, Perforated Coupons & Yearly Gallery** ([ComunidadesLiderancaView.tsx](file:///Users/larissaalbuquerque/Documents/LARISSA/larissa-albuquerque-dev/src/components/views/ComunidadesLiderancaView.tsx), [ParceriasMediaKitView.tsx](file:///Users/larissaalbuquerque/Documents/LARISSA/larissa-albuquerque-dev/src/components/views/ParceriasMediaKitView.tsx), [GaleriaAnosView.tsx](file:///Users/larissaalbuquerque/Documents/LARISSA/larissa-albuquerque-dev/src/components/views/GaleriaAnosView.tsx))
7. **2-Cell Architectural Contact Split & Bauhaus Triad Footer** ([Contato.tsx](file:///Users/larissaalbuquerque/Documents/LARISSA/larissa-albuquerque-dev/src/components/sections/Contato.tsx))
