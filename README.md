# Tournament of Elements

A one-page website for a fictional elemental fighting game, built with React and TypeScript for the Advanced Front-End Development unit at MCAST.

The game does not exist. The site was made for educational purposes.

## Features

- Full-screen hero with a looping trailer and a play / pause button
- Element selector: choose one of eight elements to see its champion and abilities
- Latest news, game modes and a game box with a 3D tilt
- Responsive layout with a mobile menu
- Works with a keyboard, and respects the "reduce motion" setting

## Built with

- React 19 with the React Compiler
- TypeScript
- Vite 8
- CSS Modules

## Run it

```bash
cd tournament-elements
npm install
npm run dev
```

Then open http://localhost:5173.

`npm run build` makes the production version and `npm run lint` checks the code.

## Project structure

```
tournament-elements/
  src/
    components/   One folder per section, with its own CSS Module
    data/         The eight elements
    types/        TypeScript interfaces
    assets/       Images, icons and the trailer
  vercel.json     Security headers for the live site
```
