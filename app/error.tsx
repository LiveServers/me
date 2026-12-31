"use client";
export default function Failure({ reset }: { reset: () => void }) {
  return (
    <main className="notice">
      Something went wrong. <button onClick={reset}>Try again</button>
    </main>
  );
}
