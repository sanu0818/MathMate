# MathMate

**An AI math homework helper for Android, iOS and web.** Snap a photo of a math problem and get the answer with a clear, step-by-step explanation. Then keep learning with a library of lessons and quizzes from elementary school to college.

Built with **React Native**, **Expo** and **TypeScript**, using **Google Gemini** to read and solve problems from images.

<p align="center">
  <img src="screenshots/home.jpeg" width="200" alt="Home screen" />
  <img src="screenshots/solution.jpeg" width="200" alt="Step-by-step solution" />
  <img src="screenshots/lesson.jpeg" width="200" alt="Learn: courses and lessons" />
  <img src="screenshots/quiz.jpeg" width="200" alt="Quizzes" />
</p>

## Features

- **Photo a problem**: take a photo or upload a picture of homework. The AI reads the problem and returns the answer, a step-by-step solution, the key concepts used, the topic and the difficulty.
- **Save solutions**: bookmark solved problems and revisit them later, stored on the device.
- **Learn**: 19 courses and 250 lessons across Elementary, Middle School, High School and College, with search and level filters. Lesson content is generated on demand.
- **Quiz**: 57 quizzes and 285 questions, with Easy, Medium and Hard quizzes for every course, a "Quick practice" mode with random questions, and explanations for every answer.
- **Light and dark mode**.

## Tech stack

| Area | Technology |
| --- | --- |
| App framework | React Native, Expo (SDK 54) |
| Language | TypeScript |
| Navigation | Expo Router (file-based routing, tabs) |
| AI | Google Gemini API (image understanding + text generation) |
| Backend | Expo Router API routes (`/api/solve`, `/api/lesson`) |
| Storage | AsyncStorage (saved problems, progress, theme) |
| Device features | Expo Image Picker, Expo Image Manipulator |

## How it works

The Gemini API key is kept **on the server only**. The app sends the photo to its own API route (`src/app/api/solve+api.ts`). The route calls Gemini and returns a structured solution, so the key is never shipped inside the app. If the main model is busy, the server automatically retries with backup models.

```
src/
├── app/            # Screens and API routes (Expo Router)
│   ├── (tabs)/     # Dashboard, Saved, Learn, Quiz, Settings
│   └── api/        # Server-side endpoints that call Gemini
├── components/     # Reusable UI components
├── data/           # Built-in curriculum and quiz questions
├── lib/            # Client-side stores and helpers
├── server/         # Gemini client, math solver, lesson generator
└── types/          # Shared TypeScript types
```

## Getting started

**Requirements:** [Node.js](https://nodejs.org/) and a free Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey).

```bash
# 1. Clone the repository
git clone https://github.com/sanu0818/MathMate.git
cd MathMate

# 2. Install dependencies
npm install

# 3. Add your API key
cp .env.example .env
# then open .env and set GEMINI_API_KEY=your-key

# 4. Start the app
npx expo start
```

Then:
- Press **w** to open it in the browser, or
- Scan the QR code with the **Expo Go** app on your phone (it needs the Expo Go version for SDK 54; your phone and computer must be on the same Wi-Fi).

## Author

**Sanuthmi Perera**: [GitHub @sanu0818](https://github.com/sanu0818)
