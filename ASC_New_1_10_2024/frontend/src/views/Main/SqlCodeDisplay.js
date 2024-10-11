import React from 'react';
import Prism from 'prismjs';

// Import SQL highlighting
import 'prismjs/components/prism-sql';

const SqlCodeDisplay = ({ code }) => {
  // Highlight SQL code
  const highlightedCode = Prism.highlight(code, Prism.languages.sql, 'sql');

  return (
    <pre className="language-sql">
      <code dangerouslySetInnerHTML={{ __html: highlightedCode }} />
    </pre>
  );
};

export default SqlCodeDisplay;
