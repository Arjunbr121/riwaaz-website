# Riwaaz · Dr. Ishani & Jigar · Save the Date

A save-the-date invitation built with React 18, Vite, Tailwind CSS 3 and Framer Motion. It opens with a short intro, then a full-screen hero with the couple's photo and names. Below that, a scratch card reveals 13 & 14 March 2027 in Udaipur, followed by a small celebration and a calendar button.

## Two name formats

| Link | Shows |
| --- | --- |
| `yoursite.com/` | Dr. Ishani & Jigar (format 1, default) |
| `yoursite.com/?format=2` | Jigar & Dr. Ishani (format 2) |

The order changes everywhere it appears: the intro, header monogram, hero, scratch card, calendar event and footer.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173. Use `npm run build` to make a production build in `dist/`.

## Change the content

Names, dates, location, copy and the photo are all in **`src/config/wedding.js`**.

The hero photo is stored in two sizes: `public/images/couple.jpg` for desktop and `couple-mobile.jpg` for phones. To change which part of the photo stays in view, edit `position` (phones) and `positionDesktop` in the config.

## Structure

```
src/
  App.jsx                     intro → hero → scratch card → footer
  config/wedding.js           all content
  components/
    IntroLoader.jsx           mandala line-draw, gold dust, names (~2.8s, click to skip)
    Header.jsx                slim sticky header with monogram
    Hero.jsx                  full-screen photo with names, parallax, scroll cue
    FloatingPetals.jsx        light CSS-only drifting petals
    Reveal.jsx                scroll-triggered fade-up wrapper
    Footer.jsx
    ornaments/Ornaments.jsx   SVG lotus, mandala, toran garland, corners, divider
    scratch/
      ScratchSection.jsx      section layout and reveal state
      ScratchCard.jsx         canvas scratch logic (mouse, touch, pen and keyboard)
      DateFace.jsx            hidden card face with the date
      Celebration.jsx         canvas burst of gold sparks and petals
      PostReveal.jsx          message + .ics download + Google Calendar link
  utils/
    paintScratchSurface.js    draws the champagne-gold foil
    calendar.js               .ics builder and Google Calendar URL
```

## Scratch card notes

- It uses pointer events, so mouse, touch and stylus all work. `touch-action: none` on the card stops the page from scrolling while you scratch.
- It auto-reveals once about **50%** of the foil is cleared. Change `REVEAL_THRESHOLD` in `ScratchCard.jsx` to adjust this.
- A "Can't scratch? Reveal it for me" link under the card reveals it with one tap.
- Keyboard users can focus the card and press Enter or Space to reveal it. Screen readers are told the date once it's revealed.
- All motion respects `prefers-reduced-motion`.
