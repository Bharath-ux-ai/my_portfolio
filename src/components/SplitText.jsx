export default function SplitText({
  text,
  as: Tag = 'h2',
  className = '',
  accentWords = [],
  accentClassName = 'accent-text',
  mode = 'scroll',
  baseDelayMs = 60,
  staggerMs = 65,
}) {
  const words = text.split(' ');
  const accentSet = new Set(accentWords);

  return (
    <Tag
      className={`${className} ${mode === 'scroll' ? 'reveal-words' : 'hero-words'}`.trim()}
      aria-label={text}
    >
      {words.map((word, index) => {
        const cleanWord = word.replace(/[.,!?]/g, '');
        const isAccent = accentSet.has(word) || accentSet.has(cleanWord);
        const delayMs = baseDelayMs + index * staggerMs;

        return (
          <span key={`${word}-${index}`} className="word-slot" aria-hidden="true">
            <span className="word-mask">
              <span
                className={`word-item ${isAccent ? accentClassName : ''}`.trim()}
                style={{ '--word-delay': `${delayMs}ms` }}
              >
                {word}
              </span>
            </span>
            {index < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </Tag>
  );
}
