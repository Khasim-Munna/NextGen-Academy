import React from 'react';
import { RotateCcw, Copy, Check, Code2, Sparkles } from 'lucide-react';

const keywordBank = {
  python: ['and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'elif', 'else', 'False', 'for', 'from', 'if', 'import', 'in', 'is', 'lambda', 'None', 'not', 'or', 'pass', 'raise', 'return', 'True', 'try', 'while', 'with', 'yield', 'print'],
  cpp: ['alignas', 'auto', 'bool', 'break', 'case', 'catch', 'class', 'const', 'continue', 'default', 'delete', 'do', 'double', 'else', 'false', 'for', 'if', 'include', 'int', 'namespace', 'new', 'nullptr', 'private', 'public', 'return', 'static', 'struct', 'switch', 'template', 'this', 'throw', 'true', 'using', 'virtual', 'void', 'while'],
  java: ['abstract', 'boolean', 'break', 'byte', 'case', 'catch', 'char', 'class', 'const', 'continue', 'default', 'do', 'double', 'else', 'extends', 'final', 'finally', 'float', 'for', 'if', 'implements', 'import', 'instanceof', 'int', 'interface', 'long', 'new', 'package', 'private', 'protected', 'public', 'return', 'static', 'super', 'switch', 'this', 'throw', 'throws', 'transient', 'true', 'false', 'void', 'volatile', 'while'],
  css: ['@media', '@supports', 'absolute', 'align-items', 'animation', 'background', 'block', 'border', 'box-shadow', 'color', 'display', 'fixed', 'flex', 'flex-direction', 'font-family', 'font-size', 'gap', 'grid', 'grid-template-columns', 'hidden', 'hover', 'inline', 'justify-content', 'margin', 'max-width', 'min-height', 'padding', 'relative', 'static', 'sticky', 'transform', 'transition', 'width', 'z-index'],
  javascript: ['async', 'await', 'break', 'case', 'catch', 'class', 'const', 'continue', 'debugger', 'default', 'delete', 'do', 'else', 'export', 'extends', 'false', 'finally', 'for', 'from', 'function', 'if', 'import', 'in', 'instanceof', 'let', 'new', 'null', 'of', 'return', 'static', 'super', 'switch', 'this', 'throw', 'true', 'try', 'typeof', 'var', 'void', 'while', 'yield'],
  html: ['DOCTYPE', 'html', 'head', 'meta', 'title', 'body', 'header', 'nav', 'main', 'section', 'article', 'aside', 'footer', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'a', 'img', 'picture', 'source', 'figure', 'figcaption', 'ul', 'ol', 'li', 'dl', 'dt', 'dd', 'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'form', 'label', 'input', 'textarea', 'select', 'option', 'button', 'audio', 'video', 'iframe', 'div', 'span', 'details', 'summary', 'dialog', 'progress', 'meter', 'time', 'code', 'pre']
};

export function CodeEditor({ language, onLanguageChange, code, onChange, onReset, fontSize = 14 }) {
  const [copied, setCopied] = React.useState(false);
  const [suggestions, setSuggestions] = React.useState([]);
  const [cursorPosition, setCursorPosition] = React.useState(0);
  const textareaRef = React.useRef(null);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const updateSuggestions = (value, position) => {
    const before = value.slice(0, position);
    const match = before.match(/[A-Za-z][A-Za-z0-9_-]*$/);
    if (!match) return setSuggestions([]);
    const token = match[0].toLowerCase();
    if (token.length < 2) return setSuggestions([]);
    const list = (keywordBank[language] || []).filter((item) => item.toLowerCase().startsWith(token) && item.toLowerCase() !== token).slice(0, 8);
    setSuggestions(list);
    setCursorPosition(position);
  };

  const handleChange = (e) => {
    const value = e.target.value;
    onChange(value);
    updateSuggestions(value, e.target.selectionStart);
  };

  const acceptSuggestion = (word) => {
    const area = textareaRef.current;
    const position = cursorPosition || area?.selectionStart || code.length;
    const before = code.slice(0, position);
    const match = before.match(/[A-Za-z][A-Za-z0-9_-]*$/);
    if (!match) return;
    const start = position - match[0].length;
    const nextCode = code.slice(0, start) + word + code.slice(position);
    onChange(nextCode);
    setSuggestions([]);
    requestAnimationFrame(() => {
      area?.focus();
      area?.setSelectionRange(start + word.length, start + word.length);
    });
  };

  const handleKeyDown = (e) => {
    if (suggestions.length && (e.key === 'Tab' || e.key === 'Enter')) {
      e.preventDefault();
      acceptSuggestion(suggestions[0]);
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const area = textareaRef.current;
      const start = area?.selectionStart ?? code.length;
      const end = area?.selectionEnd ?? start;
      const nextCode = code.slice(0, start) + '  ' + code.slice(end);
      onChange(nextCode);
      setSuggestions([]);
      requestAnimationFrame(() => {
        area?.focus();
        area?.setSelectionRange(start + 2, start + 2);
      });
      return;
    }
    if (e.key === 'Escape') setSuggestions([]);
    if (e.ctrlKey && e.code === 'Space') {
      e.preventDefault();
      updateSuggestions(code, textareaRef.current?.selectionStart ?? code.length);
    }
  };

  const lineCount = Math.max(15, (code || '').split('\n').length);
  const lineNumbers = Array.from({ length: lineCount }, (_, i) => i + 1);

  return (
    <div className="ide-editor-panel">
      <div className="ide-editor-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-cyan)' }}>
            <Code2 size={16} /><span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Language:</span>
          </div>
          <select value={language} onChange={(e) => { setSuggestions([]); onLanguageChange(e.target.value); }} style={{ background: '#1E293B', color: '#F8FAFC', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, padding: '0.25rem 0.6rem', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}>
            <option value="html">HTML5</option>
            <option value="css">CSS3</option>
            <option value="javascript">JavaScript (Node.js 20)</option>
            <option value="python">Python 3.12</option>
            <option value="cpp">C++ 20 (GCC)</option>
            <option value="java">Java 17 (OpenJDK)</option>
          </select>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#94a3b8', fontSize: '.7rem' }}><Sparkles size={12} />Autocomplete</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button onClick={handleCopy} className="btn btn-ghost-dark btn-sm" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} title="Copy Code">{copied ? <Check size={14} color="#10B981" /> : <Copy size={14} />}</button>
          <button onClick={onReset} className="btn btn-ghost-dark btn-sm" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} title="Reset Starter Code"><RotateCcw size={14} /></button>
        </div>
      </div>

      <div className="ide-code-area">
        <div className="ide-line-numbers" aria-hidden="true">{lineNumbers.map((num) => <div key={num}>{num}</div>)}</div>
        <div style={{ position: 'relative', flex: 1, minWidth: 0, height: '100%' }}>
          <textarea ref={textareaRef} value={code} onChange={handleChange} onKeyDown={handleKeyDown} onClick={(e) => updateSuggestions(e.target.value, e.target.selectionStart)} onKeyUp={(e) => updateSuggestions(e.target.value, e.target.selectionStart)} spellCheck={false} autoCapitalize="off" autoComplete="off" autoCorrect="off" className="ide-textarea" style={{ fontSize: `${fontSize}px`, width: '100%' }} placeholder="Start typing… Tab = indent • Ctrl+Space = suggestions" />
          {suggestions.length > 0 && <div style={{ position: 'absolute', left: 14, bottom: 18, minWidth: 180, maxWidth: 280, background: '#0f172a', border: '1px solid #334155', borderRadius: 8, boxShadow: '0 12px 30px rgba(0,0,0,.35)', zIndex: 30, overflow: 'hidden' }}>
            <div style={{ padding: '.45rem .65rem', fontSize: '.68rem', color: '#94a3b8', borderBottom: '1px solid #1e293b' }}>Suggestions · Tab/Enter to insert</div>
            {suggestions.map((item, index) => <button key={item} onMouseDown={(e) => e.preventDefault()} onClick={() => acceptSuggestion(item)} style={{ display: 'block', width: '100%', textAlign: 'left', border: 0, background: index === 0 ? '#172554' : 'transparent', color: '#e2e8f0', padding: '.45rem .65rem', cursor: 'pointer', fontFamily: 'var(--font-family-mono)' }}>{item}</button>)}
          </div>}
        </div>
      </div>
    </div>
  );
}
