const lesson = (title, summary, points, example, code = '') => ({ title, summary, points, example, code });

const htmlModules = [
  {
    title: 'Module 1: Web & HTML Foundations',
    lessons: [
      lesson('How the Web Works', 'Understand browsers, servers, URLs, HTTP requests and responses before writing HTML.', ['Browser requests a resource from a server', 'HTML is the document structure returned to the browser', 'A URL identifies a resource on the web'], 'When you open a website, the browser requests HTML, then loads related CSS, JavaScript, fonts and images.'),
      lesson('What is HTML?', 'HTML is the markup language used to describe the structure and meaning of web content.', ['HTML uses elements and attributes', 'HTML5 is the modern HTML standard', 'HTML is not a programming language'], '<h1>NextGen Academy</h1>\n<p>Learn by building.</p>', '<h1>NextGen Academy</h1>\n<p>Learn by building.</p>'),
      lesson('HTML Elements & Tags', 'Learn opening tags, closing tags, nesting and empty/void elements.', ['Elements form the document tree', 'Elements should be nested correctly', 'Void elements such as img and input do not need closing tags'], '<p>Hello <strong>NextGen</strong></p>', '<p>Hello <strong>NextGen</strong></p>'),
      lesson('Create Your First Page', 'Build a valid HTML5 page using the standard document structure.', ['DOCTYPE declares HTML5', 'head stores metadata', 'body contains page content'], '<!DOCTYPE html>\n<html>\n<head><title>My Page</title></head>\n<body><h1>Hello</h1></body>\n</html>', '<!DOCTYPE html>\n<html>\n<head><title>My Page</title></head>\n<body><h1>Hello</h1></body>\n</html>')
    ]
  },
  {
    title: 'Module 2: Document Structure & Metadata',
    lessons: [
      lesson('DOCTYPE, html, head and body', 'Understand the four pieces every normal HTML document needs.', ['DOCTYPE is a declaration', 'html is the root element', 'head contains metadata and body contains visible content'], '<html lang="en"> ... </html>'),
      lesson('Title and Metadata', 'Use title and meta elements to describe a page to browsers and search engines.', ['A useful title improves usability', 'charset should normally be UTF-8', 'viewport metadata supports responsive layouts'], '<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">'),
      lesson('Comments and Formatting', 'Write readable HTML with comments and consistent indentation.', ['Comments are ignored by the browser', 'Indent nested elements', 'Keep structure easy to scan'], '<!-- Course hero -->\n<section>...</section>', '<!-- Course hero -->\n<section>...</section>'),
      lesson('Paths and File Organization', 'Use relative paths correctly for pages, images and assets.', ['../ moves to a parent directory', './ refers to the current directory', 'Keep assets organized'], '<img src="images/logo.png" alt="NextGen Academy">')
    ]
  },
  {
    title: 'Module 3: Text & Content Elements',
    lessons: [
      lesson('Headings and Paragraphs', 'Create a clear content hierarchy using h1-h6 and paragraphs.', ['Prefer one clear page topic', 'Do not choose headings only for size', 'Use paragraphs for normal text'], '<h1>HTML Course</h1>\n<h2>Module 1</h2>\n<p>Learn HTML step by step.</p>'),
      lesson('Text Semantics', 'Use strong, em, mark, small, del and ins when the meaning calls for them.', ['strong communicates importance', 'em communicates emphasis', 'Semantic markup gives content meaning'], '<p><strong>Important:</strong> Save your work.</p>'),
      lesson('Line Breaks and Rules', 'Use br for intentional line breaks and hr for thematic breaks.', ['Avoid repeated br elements for layout', 'CSS controls spacing', 'hr represents a thematic break'], '<p>Line one<br>Line two</p>'),
      lesson('Quotes, Code and Preformatted Text', 'Represent quotations and code snippets semantically.', ['blockquote for longer quotations', 'q for short inline quotations', 'code and pre for code content'], '<pre><code>console.log("Hello");</code></pre>')
    ]
  },
  {
    title: 'Module 4: Attributes & Global Attributes',
    lessons: [
      lesson('Attribute Syntax', 'Add extra information to elements using name-value pairs.', ['Attributes go in the opening tag', 'Quote attribute values', 'Different elements support different attributes'], '<a href="/courses">Courses</a>'),
      lesson('id and class', 'Use id for a unique element and class for reusable grouping.', ['id values should be unique on a page', 'A class can be reused', 'CSS and JavaScript commonly use these hooks'], '<section id="hero" class="section featured">...</section>'),
      lesson('title, lang and dir', 'Use global attributes to add context and language direction.', ['lang improves language interpretation', 'dir supports rtl content', 'title can provide supplementary information'], '<html lang="en">'),
      lesson('Boolean and Data Attributes', 'Understand attributes such as required, disabled and custom data-* attributes.', ['Boolean attributes are true when present', 'data-* stores custom information', 'Prefer standard attributes when available'], '<input required disabled>')
    ]
  },
  {
    title: 'Module 5: Links & Navigation',
    lessons: [
      lesson('Anchor Element and href', 'Create links between pages and resources.', ['Use a for navigation', 'href identifies the destination', 'Use meaningful link text'], '<a href="about.html">About NextGen</a>'),
      lesson('Relative and Absolute URLs', 'Know when to use local paths and full web URLs.', ['Relative URLs suit your own pages', 'Absolute URLs identify external resources', 'Test links after moving files'], '<a href="../index.html">Home</a>'),
      lesson('Page Sections and Anchors', 'Link directly to a section using fragment identifiers.', ['Target ids with #id', 'Useful for long pages', 'Keep ids descriptive'], '<a href="#projects">Jump to Projects</a>'),
      lesson('Navigation Menus', 'Build accessible navigation using nav and lists.', ['nav identifies navigation', 'Use clear labels', 'Keep repeated navigation consistent'], '<nav><a href="/">Home</a><a href="/courses">Courses</a></nav>')
    ]
  },
  {
    title: 'Module 6: Images & Responsive Media',
    lessons: [
      lesson('Images with img', 'Add images with source and alternative text.', ['src points to the image', 'alt describes meaningful images', 'Decorative images can use empty alt text'], '<img src="logo.png" alt="NextGen Academy logo">'),
      lesson('Figure and Figcaption', 'Group an image with a caption when the caption belongs to the media.', ['figure groups self-contained media', 'figcaption labels the media', 'Useful for diagrams and screenshots'], '<figure><img src="campus.jpg" alt="College campus"><figcaption>VVIT campus</figcaption></figure>'),
      lesson('Picture and Source', 'Provide different image sources for different conditions.', ['picture can contain source elements', 'Useful for art direction', 'img remains the fallback'], '<picture><source media="(min-width: 900px)" srcset="hero-large.jpg"><img src="hero.jpg" alt="Learning dashboard"></picture>'),
      lesson('Image Best Practices', 'Choose useful alt text, sensible dimensions and optimized assets.', ['Do not put “image of” in normal alt text', 'Keep filenames meaningful', 'Optimization also matters for performance'], 'Use descriptive alt text such as “HTML course dashboard”.')
    ]
  },
  {
    title: 'Module 7: Lists',
    lessons: [
      lesson('Unordered Lists', 'Create bullet lists for items without a required order.', ['ul contains list items', 'li represents each item', 'Great for features and navigation'], '<ul><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>'),
      lesson('Ordered Lists', 'Represent sequences, steps and rankings.', ['ol communicates order', 'li is used for each step', 'The browser handles numbering'], '<ol><li>Learn HTML</li><li>Practice</li><li>Build a project</li></ol>'),
      lesson('Description Lists', 'Represent terms and their descriptions.', ['dl contains terms and descriptions', 'dt defines the term', 'dd gives its description'], '<dl><dt>HTML</dt><dd>Web page structure</dd></dl>'),
      lesson('Nested Lists', 'Combine list types to model hierarchical content.', ['Nest lists inside list items', 'Keep nesting meaningful', 'Useful for course roadmaps'], '<ul><li>Frontend<ul><li>HTML</li><li>CSS</li></ul></li></ul>')
    ]
  },
  {
    title: 'Module 8: Tables',
    lessons: [
      lesson('Table Basics', 'Represent genuine tabular data using rows, headers and cells.', ['table contains tabular data', 'tr creates a row', 'td creates a data cell'], '<table><tr><td>HTML</td><td>Beginner</td></tr></table>'),
      lesson('Table Headers and Caption', 'Make tables understandable with th and caption.', ['th identifies headers', 'caption names the table', 'Use scope where helpful'], '<table><caption>Course Progress</caption><tr><th>Course</th><th>Progress</th></tr></table>'),
      lesson('thead, tbody and tfoot', 'Structure larger tables into logical regions.', ['thead contains headers', 'tbody contains data', 'tfoot can summarize results'], '<table><thead>...</thead><tbody>...</tbody><tfoot>...</tfoot></table>'),
      lesson('colspan and rowspan', 'Merge cells when the data model actually needs it.', ['colspan spans columns', 'rowspan spans rows', 'Avoid using tables for page layout'], '<td colspan="2">Total</td>')
    ]
  },
  {
    title: 'Module 9: Audio, Video & Embeds',
    lessons: [
      lesson('Audio', 'Embed audio with controls and source elements.', ['controls gives the user playback controls', 'source supports fallback formats', 'Do not autoplay unexpectedly'], '<audio controls><source src="lesson.mp3" type="audio/mpeg"></audio>'),
      lesson('Video', 'Embed educational videos with controls, poster images and sources.', ['poster provides a preview image', 'controls improves usability', 'Provide meaningful fallback text'], '<video controls poster="lesson.jpg"><source src="lesson.mp4" type="video/mp4"></video>'),
      lesson('Iframes', 'Embed external documents or services carefully.', ['iframe embeds another browsing context', 'Use a descriptive title', 'Only embed trusted content'], '<iframe title="NextGen demo" src="https://example.com"></iframe>'),
      lesson('Media Accessibility', 'Make multimedia usable with captions and clear controls.', ['Captions help users who cannot hear audio', 'Provide transcripts when useful', 'Avoid autoplay with sound'])
    ]
  },
  {
    title: 'Module 10: Containers & Content Grouping',
    lessons: [
      lesson('Div as a Generic Container', 'Use div when no semantic element fits.', ['div has no special meaning', 'Do not use div for everything', 'CSS can style grouped content'], '<div class="card">Course information</div>'),
      lesson('Span for Inline Content', 'Use span to group a small piece of inline content.', ['span is inline by default', 'Useful for styling or scripting hooks', 'Do not replace semantic elements unnecessarily'], '<p>Learn <span class="highlight">HTML</span> today.</p>'),
      lesson('Block and Inline Thinking', 'Understand how elements participate in document flow before CSS layout.', ['HTML establishes structure', 'CSS controls layout', 'Do not use HTML tags only to get a visual shape']),
      lesson('Reusable Content Patterns', 'Create consistent cards, sections and wrappers that CSS can later style.', ['Keep markup predictable', 'Use classes with clear meaning', 'Favor reusable structure'])
    ]
  },
  {
    title: 'Module 11: Semantic HTML5 Layout',
    lessons: [
      lesson('header and nav', 'Identify page or section introductions and navigation areas.', ['header can appear at page or section level', 'nav is for major navigation blocks', 'Semantic tags improve document structure']),
      lesson('main, section and article', 'Choose the right semantic container for primary, grouped and independent content.', ['main should represent primary content', 'section should normally have a topic', 'article can stand on its own']),
      lesson('aside and footer', 'Mark complementary content and closing information.', ['aside is related but not central', 'footer can contain copyright or related links', 'Semantic regions help assistive technologies']),
      lesson('Build a Semantic Page', 'Combine semantic regions into a real landing page.', ['header → nav → main → sections/articles → footer', 'Use headings inside meaningful regions', 'Avoid unnecessary wrapper divs'], '<header>...</header><main><section><h2>Courses</h2></section></main><footer>...</footer>')
    ]
  },
  {
    title: 'Module 12: Forms Fundamentals',
    lessons: [
      lesson('Form and Label', 'Build forms that connect labels to controls.', ['form groups a submission workflow', 'label should identify a control', 'for should match input id'], '<label for="email">Email</label><input id="email" name="email">'),
      lesson('Text Inputs', 'Collect names, usernames, email addresses and other text values.', ['name identifies submitted data', 'type changes browser behavior', 'placeholder is a hint, not a label'], '<input type="text" name="fullName">'),
      lesson('Textarea, Select and Option', 'Collect longer text and choose from controlled options.', ['textarea is for multi-line text', 'select provides options', 'option represents one choice'], '<select name="course"><option>HTML</option><option>CSS</option></select>'),
      lesson('Buttons', 'Use buttons correctly for submitting, resetting and general actions.', ['submit sends form data', 'reset restores initial values', 'button is for custom actions'])
    ]
  },
  {
    title: 'Module 13: Form Controls & Validation',
    lessons: [
      lesson('Radio and Checkbox', 'Collect one choice or multiple independent choices.', ['Radio buttons share a name for one group', 'Checkboxes allow multiple choices', 'Always provide labels']),
      lesson('Date, Number, File and Search', 'Use specialized input types to improve user experience.', ['Choose the type that matches the data', 'Browsers provide useful controls', 'Server validation is still required']),
      lesson('required, min, max and length', 'Add native HTML constraints before submission.', ['required prevents empty submission', 'min/max constrain numbers', 'minlength/maxlength constrain text']),
      lesson('pattern, autocomplete and disabled states', 'Use native attributes to guide input and browser behavior.', ['pattern validates a regular expression', 'autocomplete helps repeated forms', 'disabled controls are not submitted'])
    ]
  },
  {
    title: 'Module 14: Advanced HTML Elements',
    lessons: [
      lesson('details and summary', 'Create native expandable sections without JavaScript.', ['summary is the visible control', 'details holds expandable content', 'Great for FAQs']),
      lesson('dialog', 'Understand the native dialog element for modal-like interfaces.', ['dialog represents a dialog window', 'JavaScript controls opening in most cases', 'Keep focus and accessibility in mind']),
      lesson('progress and meter', 'Represent progress and scalar measurements.', ['progress shows task completion', 'meter shows a value within a known range', 'Use the element that matches the meaning']),
      lesson('time, abbr and data', 'Mark machine-readable dates, abbreviations and data values.', ['time can expose datetime', 'abbr explains abbreviations', 'data can associate values with labels'])
    ]
  },
  {
    title: 'Module 15: Accessibility',
    lessons: [
      lesson('Heading Hierarchy', 'Create a logical outline so users can understand page structure.', ['Headings communicate hierarchy', 'Do not skip levels only for visual size', 'Use CSS for visual styling']),
      lesson('Accessible Images and Links', 'Write useful alternative text and link labels.', ['Alt text should convey purpose', 'Avoid vague “click here” links', 'Decorative images can have empty alt']),
      lesson('Accessible Forms', 'Make forms easier to understand and complete.', ['Every control needs a label', 'Group related controls with fieldset/legend', 'Use native controls where possible']),
      lesson('Keyboard and ARIA Basics', 'Understand keyboard access and why native HTML should come before ARIA.', ['Interactive elements must be reachable', 'Native buttons and links have built-in behavior', 'ARIA supplements semantics; it does not replace HTML'])
    ]
  },
  {
    title: 'Module 16: SEO & Metadata',
    lessons: [
      lesson('Title and Meta Description', 'Write page metadata that accurately represents the content.', ['Title should be specific', 'Description should summarize the page', 'Metadata should match visible content']),
      lesson('Semantic Content for SEO', 'Use meaningful headings, sections and links to clarify page topics.', ['Structure helps machines interpret content', 'Avoid keyword stuffing', 'Quality content matters more than tag tricks']),
      lesson('Canonical and Robots Awareness', 'Understand common crawl-related metadata concepts.', ['Canonical helps consolidate duplicate URLs', 'Robots directives communicate crawl preferences', 'Use these deliberately']),
      lesson('Social Metadata Basics', 'Know the purpose of common social sharing metadata.', ['Open Graph controls shared previews on many platforms', 'Twitter/X cards have their own metadata conventions', 'Always provide a useful title and description'])
    ]
  },
  {
    title: 'Module 17: Performance & Best Practices',
    lessons: [
      lesson('Clean HTML', 'Write maintainable markup that other developers can understand.', ['Indent consistently', 'Use semantic elements', 'Remove unnecessary wrappers']),
      lesson('Loading and Resource Hints', 'Understand the basics of how resource loading affects page speed.', ['Large images can slow pages', 'Use appropriate media formats', 'Preload/prefetch should be used intentionally']),
      lesson('Validation and Browser DevTools', 'Find malformed markup and inspect the document tree.', ['Read console errors', 'Inspect elements', 'Validate your HTML regularly']),
      lesson('Security-Aware Markup', 'Avoid unsafe embedding and understand basic target/rel practices.', ['Only embed trusted content', 'Use rel="noopener" with external new-tab links where appropriate', 'Never trust client-side validation as security'])
    ]
  },
  {
    title: 'Module 18: Debugging HTML',
    lessons: [
      lesson('Broken Nesting', 'Recognize incorrect nesting and missing closing tags.', ['Keep parent-child relationships valid', 'Use indentation to spot mistakes', 'Browser recovery does not mean markup is correct']),
      lesson('Broken Paths', 'Debug missing pages, images and media caused by incorrect paths.', ['Check current file location', 'Check filename and extension', 'Watch for case sensitivity when deployed']),
      lesson('Form Debugging', 'Inspect controls, names and validation when a form behaves unexpectedly.', ['Every submitted control needs name', 'Check required constraints', 'Use browser validation messages as clues']),
      lesson('Final HTML Checklist', 'Run a professional checklist before shipping a page.', ['Valid structure', 'Semantic regions', 'Accessible labels and alt text', 'Useful title and metadata', 'Working links and assets'])
    ]
  },
  {
    title: 'Module 19: Real-World Mini Projects',
    lessons: [
      lesson('Project 1: Personal Profile', 'Build a profile page combining headings, links, images, lists and semantic sections.', ['Use semantic sections', 'Add an accessible profile image', 'Create a contact area']),
      lesson('Project 2: College Timetable', 'Build a structured timetable using proper table semantics.', ['caption the table', 'use th for headers', 'use thead/tbody appropriately']),
      lesson('Project 3: Registration Form', 'Build a realistic student registration form with native validation.', ['labels for every control', 'radio/checkbox/select', 'required and length constraints']),
      lesson('Project 4: Multi-page College Site', 'Connect Home, About, Courses, Gallery and Contact pages.', ['consistent navigation', 'relative links', 'semantic page structure'])
    ]
  },
  {
    title: 'Module 20: Final Project & HTML Mastery',
    lessons: [
      lesson('Plan the Website', 'Turn requirements into a page map, content hierarchy and semantic structure.', ['Define pages', 'Define reusable navigation', 'Plan content before coding']),
      lesson('Build the HTML', 'Create a complete educational website using the full HTML toolkit.', ['semantic layout', 'forms and tables', 'media and accessible content']),
      lesson('Audit and Improve', 'Review accessibility, SEO, validation, paths and maintainability.', ['test keyboard navigation', 'check labels and alt text', 'validate structure']),
      lesson('HTML Mastery Assessment', 'Complete a final assessment and challenge before moving to CSS.', ['Theory checkpoint', 'MCQ assessment', 'Coding challenge', 'Final project submission'])
    ]
  }
];

const cssTopics = [
  ['CSS Fundamentals', ['CSS syntax & selectors', 'Inline, internal & external CSS', 'Cascade and inheritance', 'First responsive card']],
  ['Selectors & Specificity', ['Element, class & ID selectors', 'Attribute & pseudo-class selectors', 'Specificity calculation', 'Combinators & nesting strategy']],
  ['Colors, Units & Typography', ['Color systems & gradients', 'px, %, rem, em, vw & vh', 'Font stacks & text hierarchy', 'Readable type scales']],
  ['Box Model', ['Content, padding, border & margin', 'box-sizing', 'Margin collapse', 'Cards, borders & shadows']],
  ['Display & Positioning', ['block, inline & inline-block', 'position: relative/absolute', 'fixed & sticky UI', 'z-index & stacking contexts']],
  ['Flexbox', ['Flex container fundamentals', 'Main/cross axis', 'Gap, alignment & wrapping', 'Navigation and card layouts']],
  ['CSS Grid', ['Grid tracks & gaps', 'grid-template-columns', 'Areas and auto placement', 'Dashboard and gallery layouts']],
  ['Responsive Design', ['Mobile-first CSS', 'Media queries', 'Fluid sizing with clamp()', 'Responsive navigation & cards']],
  ['Transitions & Animations', ['Transitions', 'Transforms', 'Keyframes', 'Reduced-motion friendly animation']],
  ['Components & Design Systems', ['CSS custom properties', 'Reusable buttons & cards', 'Spacing and radius tokens', 'Component states']],
  ['Advanced CSS', ['Pseudo-elements', 'CSS functions', 'Container queries', 'Modern selectors & architecture']],
  ['CSS Projects', ['Portfolio hero', 'Responsive course card grid', 'Pricing section', 'Complete NextGen landing page']]
];
const cssModules = cssTopics.map(([title, lessons]) => ({
  title: `Module ${cssTopics.findIndex(([name]) => name === title) + 1}: ${title}`,
  lessons: lessons.map((name) => lesson(name, `Learn ${name} through a practical NextGen UI task.`, ['Understand the syntax and when to use it', 'Study a production-style example', 'Apply the pattern in a small interface']))
}));

const jsTopics = [
  ['JavaScript Foundations', ['Runtime & execution', 'Variables with let and const', 'Primitive values', 'Expressions & statements']],
  ['Variables & Data Types', ['Strings, numbers & booleans', 'null & undefined', 'Type conversion', 'Template literals']],
  ['Operators & Control Flow', ['Arithmetic & comparison', 'Logical operators', 'if / else', 'switch and guard clauses']],
  ['Functions', ['Function declarations', 'Parameters & return values', 'Arrow functions', 'Scope & closures']],
  ['Arrays & Objects', ['Array methods', 'Objects & property access', 'Destructuring', 'Spread and rest']],
  ['ES6+ Features', ['let, const & modules', 'Optional chaining', 'Nullish coalescing', 'Map, Set and modern syntax']],
  ['DOM Manipulation', ['Selecting elements', 'Changing text & classes', 'Creating elements', 'Building UI from data']],
  ['Events & Forms', ['Event listeners', 'Event objects', 'Form validation', 'Event delegation']],
  ['Async JavaScript', ['Call stack & event loop', 'Promises', 'async / await', 'Error handling with try/catch']],
  ['Fetch & APIs', ['HTTP basics', 'fetch()', 'JSON data', 'Loading, error & empty states']],
  ['Error Handling & Storage', ['Debugging workflow', 'Console and breakpoints', 'localStorage', 'sessionStorage']],
  ['Modules & Tooling', ['export & import', 'Module boundaries', 'Vite development workflow', 'Production build basics']],
  ['JavaScript Projects', ['Interactive portfolio', 'Quiz application', 'API-powered dashboard', 'Complete frontend capstone']]
];
const jsModules = jsTopics.map(([title, lessons]) => ({
  title: `Module ${jsTopics.findIndex(([name]) => name === title) + 1}: ${title}`,
  lessons: lessons.map((name) => lesson(name, `Learn ${name} by building a focused interactive feature in the NextGen workspace.`, ['Understand the JavaScript mental model', 'Follow a guided example', 'Write and test the feature yourself']))
}));

const frontendCourse = {
  id: 'frontend-complete',
  title: 'Frontend Development: HTML, CSS & JavaScript',
  category: 'programming',
  categoryLabel: 'Frontend Development',
  difficulty: 'Beginner to Advanced',
  level: 'All Levels',
  rating: 5.0,
  enrolledCount: 0,
  duration: '100+ Hours',
  lessonsCount: [...htmlModules, ...cssModules, ...jsModules].reduce((n, m) => n + m.lessons.length, 0),
  hasMCQ: true,
  hasPractice: true,
  hasTheory: true,
  featured: true,
  instructor: 'NextGen Academy Curriculum Team',
  shortDesc: 'Build modern websites from zero with structured theory, MCQs, coding practice, projects and an integrated learning IDE.',
  overview: 'A practical frontend path: learn HTML structure, CSS styling and JavaScript interaction through Theory → MCQ → Guided Build → Challenge → Review.',
  tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web', 'Projects', 'Interview Prep'],
  roadmapLabel: 'NextGen Frontend Roadmap',
  modules: htmlModules,
  cssModules,
  jsModules
};

export { htmlModules, cssModules, jsModules, frontendCourse };
