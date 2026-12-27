# Fernwick Gym: member app (demo project)

![The app on its devices](docs/cover.jpg)

One React Native app for Android and iPhone. Members book classes, track workouts and show a check-in code.
Fernwick Gym, its coaches and its members are made up.

## Try it on your phone (needs Node 22.13 or newer)

    npm install
    npx expo start

Install the Expo Go app on your phone, join the same Wi-Fi as your computer, and scan the code in the terminal.
Press `w` in the terminal to open it in a browser instead.

## What it does

- Classes: 7-day timetable, places left, waiting list when full, no overlapping bookings, 8 classes a month, free cancelling up to 2 hours before
- Workouts: starts from last time's weights, rest timer, progress chart, still there if you close the app midway
- My card: check-in code, classes left, all bookings

## Tests

    npm test        # booking and workout rules
    npm run check   # types

## Where things are

- `src/lib`: the rules (booking, workouts, dates) and saved data, with tests
- `src/app`: the screens, one file each
- `src/ui`: shared parts, colours and drawings

## Not included

It is a demo, so the timetable is sample data and everything is saved on the phone. A real gym would need a server
(shared bookings, sign-in, moving people up the waiting list), notifications and payments.

Built with React Native, Expo, Expo Router and TypeScript.
