import { useEffect, useState } from "react";

// Types a word letter by letter, pauses, erases it, then moves to the next.
export default function useTypewriter(words) {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0, j = 0, deleting = false, id;
    const tick = () => {
      const word = words[i];
      j += deleting ? -1 : 1;
      setText(word.slice(0, j));
      let ms = deleting ? 35 : 80;
      if (!deleting && j === word.length) { deleting = true; ms = 1500; }
      else if (deleting && j === 0) { deleting = false; i = (i + 1) % words.length; ms = 350; }
      id = setTimeout(tick, ms);
    };
    id = setTimeout(tick, 600);
    return () => clearTimeout(id);
  }, [words]);
  return text;
}
