"use client";

import { useState } from "react";

type Personality =
  | "Bold Adventurer"
  | "Cozy Classic"
  | "Zen Minimalist"
  | "Social Butterfly";

interface Answer {
  text: string;
  icon: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

const questions: Question[] = [
  {
    question: "You find a mysterious door. What's behind it?",
    answers: [
      {
        text: "A hidden rooftop with a city view",
        icon: "🏙️",
        personality: "Bold Adventurer",
      },
      {
        text: "A cozy library with a fireplace",
        icon: "📚",
        personality: "Cozy Classic",
      },
      {
        text: "A peaceful zen garden",
        icon: "🌿",
        personality: "Zen Minimalist",
      },
      {
        text: "A lively party already in full swing",
        icon: "🎉",
        personality: "Social Butterfly",
      },
    ],
  },
  {
    question: "Pick a superpower.",
    answers: [
      { text: "Time travel", icon: "⏳", personality: "Bold Adventurer" },
      {
        text: "Ability to make anyone feel at home",
        icon: "🏠",
        personality: "Cozy Classic",
      },
      { text: "Invisibility", icon: "👻", personality: "Zen Minimalist" },
      { text: "Mind reading", icon: "🧠", personality: "Social Butterfly" },
    ],
  },
  {
    question: "You're a color. Which one?",
    answers: [
      { text: "Electric red", icon: "🔴", personality: "Bold Adventurer" },
      { text: "Warm amber", icon: "🟠", personality: "Cozy Classic" },
      { text: "Soft sage green", icon: "🟢", personality: "Zen Minimalist" },
      { text: "Bright coral", icon: "🩷", personality: "Social Butterfly" },
    ],
  },
  {
    question:
      "You're stranded on a desert island. What's the one thing you bring?",
    answers: [
      {
        text: "A knife and a fire starter",
        icon: "🔥",
        personality: "Bold Adventurer",
      },
      { text: "A cozy blanket", icon: "🧶", personality: "Cozy Classic" },
      { text: "A journal", icon: "📓", personality: "Zen Minimalist" },
      {
        text: "A satellite phone to call friends",
        icon: "📡",
        personality: "Social Butterfly",
      },
    ],
  },
  {
    question: "Pick an element.",
    answers: [
      { text: "Fire", icon: "🔥", personality: "Bold Adventurer" },
      { text: "Earth", icon: "🌍", personality: "Cozy Classic" },
      { text: "Air", icon: "💨", personality: "Zen Minimalist" },
      { text: "Water", icon: "🌊", personality: "Social Butterfly" },
    ],
  },
  {
    question: "It's Saturday morning. What are you doing?",
    answers: [
      {
        text: "Something spontaneous — maybe skydiving",
        icon: "🪂",
        personality: "Bold Adventurer",
      },
      {
        text: "Making pancakes in pajamas",
        icon: "🥞",
        personality: "Cozy Classic",
      },
      {
        text: "Meditating with a cup of tea",
        icon: "🧘",
        personality: "Zen Minimalist",
      },
      {
        text: "Brunch with the crew",
        icon: "🥂",
        personality: "Social Butterfly",
      },
    ],
  },
];

const personalityResults: Record<
  Personality,
  { coffee: string; tagline: string; emoji: string }
> = {
  "Bold Adventurer": {
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    emoji: "⚡",
  },
  "Cozy Classic": {
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    emoji: "☕",
  },
  "Zen Minimalist": {
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
    emoji: "🍃",
  },
  "Social Butterfly": {
    coffee: "Cappuccino",
    tagline: "Coffee is better with company",
    emoji: "🦋",
  },
};

function getResult(answers: Personality[]): Personality {
  const tally: Record<string, number> = {};
  const order: Personality[] = [];

  for (const a of answers) {
    if (!(a in tally)) {
      order.push(a);
      tally[a] = 0;
    }
    tally[a]++;
  }

  let best = order[0];
  for (const p of order) {
    if (tally[p] > tally[best]) {
      best = p;
    }
  }
  return best;
}

export default function Home() {
  const [screen, setScreen] = useState<"welcome" | "quiz" | "result">(
    "welcome"
  );
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  function handleStart() {
    setScreen("quiz");
    setCurrentQ(0);
    setAnswers([]);
  }

  function handleAnswer(personality: Personality, index: number) {
    if (selected !== null) return;
    setSelected(index);

    setTimeout(() => {
      const newAnswers = [...answers, personality];
      setAnswers(newAnswers);
      setSelected(null);

      if (currentQ < questions.length - 1) {
        setCurrentQ(currentQ + 1);
      } else {
        setScreen("result");
      }
    }, 400);
  }

  function handleRetake() {
    setScreen("welcome");
    setCurrentQ(0);
    setAnswers([]);
    setSelected(null);
  }

  // Welcome Screen
  if (screen === "welcome") {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="max-w-lg text-center">
          <div className="mb-6 text-6xl">☕</div>
          <h1 className="mb-4 font-serif text-4xl font-bold tracking-tight text-[var(--accent)] md:text-5xl">
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="mb-8 text-lg text-[var(--foreground)]/70">
            Answer 6 fun questions and discover the coffee that matches your
            vibe. It only takes a minute!
          </p>
          <button
            onClick={handleStart}
            className="rounded-full bg-[var(--accent)] px-8 py-3 text-lg font-medium text-white hover:bg-[var(--accent-hover)] active:scale-95"
          >
            Start Quiz
          </button>
          <p className="mt-6 text-sm text-[var(--foreground)]/40">
            Basecamp Coffee Rewards
          </p>
        </div>
      </div>
    );
  }

  // Result Screen
  if (screen === "result") {
    const personality = getResult(answers);
    const result = personalityResults[personality];

    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="max-w-lg text-center">
          <div className="mb-4 text-7xl">{result.emoji}</div>
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-[var(--accent-light)]">
            You&apos;re a
          </p>
          <h1 className="mb-3 font-serif text-4xl font-bold text-[var(--accent)] md:text-5xl">
            {personality}
          </h1>
          <p className="mb-8 text-xl italic text-[var(--foreground)]/60">
            &ldquo;{result.tagline}&rdquo;
          </p>

          <div className="mx-auto mb-8 max-w-sm rounded-2xl bg-[var(--cream)] p-6">
            <p className="mb-1 text-sm font-medium uppercase tracking-wider text-[var(--accent-light)]">
              Your Coffee
            </p>
            <p className="font-serif text-2xl font-bold text-[var(--accent)]">
              {result.coffee}
            </p>
          </div>

          <button
            onClick={handleRetake}
            className="rounded-full bg-[var(--accent)] px-8 py-3 text-lg font-medium text-white hover:bg-[var(--accent-hover)] active:scale-95"
          >
            Retake Quiz
          </button>
          <p className="mt-6 text-sm text-[var(--foreground)]/40">
            Basecamp Coffee Rewards
          </p>
        </div>
      </div>
    );
  }

  // Quiz Screen
  const q = questions[currentQ];
  const progress = ((currentQ + 1) / questions.length) * 100;

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-lg">
        {/* Progress bar */}
        <div className="mb-2 flex items-center justify-between text-sm text-[var(--foreground)]/50">
          <span>
            Question {currentQ + 1} of {questions.length}
          </span>
        </div>
        <div className="mb-8 h-2 overflow-hidden rounded-full bg-[var(--cream)]">
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question */}
        <h2 className="mb-6 font-serif text-2xl font-bold text-[var(--accent)] md:text-3xl">
          {q.question}
        </h2>

        {/* Answer Options */}
        <div className="flex flex-col gap-3">
          {q.answers.map((a, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(a.personality, i)}
              className={`answer-option flex items-center gap-4 rounded-xl border-2 p-4 text-left text-lg
                ${
                  selected === i
                    ? "border-[var(--accent)] bg-[var(--cream)]"
                    : "border-[var(--warm-gray)]/40 bg-[var(--card-bg)] hover:border-[var(--accent-light)] hover:bg-[var(--cream)]/50"
                }
              `}
            >
              <span className="text-2xl">{a.icon}</span>
              <span>{a.text}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
