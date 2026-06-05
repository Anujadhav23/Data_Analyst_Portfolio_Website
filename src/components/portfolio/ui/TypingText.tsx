import { useEffect, useState } from "react";

export function TypingText({ words, speed = 90, pause = 2500, deleteSpeed = 40 }: { words: string[]; speed?: number; pause?: number; deleteSpeed?: number }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setI((p) => (p + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setText((t) => (deleting ? word.substring(0, t.length - 1) : word.substring(0, t.length + 1)));
        },
        deleting ? deleteSpeed : speed,
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, i, words, speed, pause, deleteSpeed]);

  return (
    <span className="font-mono text-primary">
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-primary align-middle" />
    </span>
  );
}