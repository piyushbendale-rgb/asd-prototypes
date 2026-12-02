import React from 'react';
import parse from 'autosuggest-highlight/parse';
import match from 'autosuggest-highlight/match';
import { HighlightedSpan, Span } from '@/components/ui/common/text-highlighter/styles/Index.style';

const TextHighlighter: React.FC<{
  text: string;
  keyword: string | null;

}> = (
  {
    text,
    keyword,

  }) => {
    if (!keyword) return <span>{text}</span>;
    const matches = match(text, keyword, { findAllOccurrences: true, insideWords: true });
    const parts = parse(text, matches);

    return (
      <span>
        {parts.map((part: any, index: number) =>
          part.highlight ? (
            <HighlightedSpan key={index}>{part.text}</HighlightedSpan>
          ) : (
            <Span key={index}>{part.text}</Span>
          )
        )}
      </span>
    );
  };

export default TextHighlighter;
