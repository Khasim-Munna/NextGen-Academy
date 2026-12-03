/* V6: lesson-specific theory catalog. Generated from the bundled 180-lesson curriculum. */
export const lessonTheoryCatalog = {
  "html::How the Web Works": {
    "what": "The web is a request-and-response system. A browser resolves a URL, requests resources over HTTP, receives HTML/CSS/JS/assets, and builds a page from them.",
    "use": "Use this mental model to debug pages, understand APIs, and know where a frontend problem actually occurs.",
    "syntax": "Browser → DNS → HTTP request → server response → HTML/CSS/JS → rendered page",
    "example": "A student opens /courses: the browser requests the document, then requests linked CSS, JavaScript, images and fonts before the final interface appears.",
    "conclusion": "Think in layers: network delivers resources; HTML structures them; CSS presents them; JavaScript adds behaviour."
  },
  "html::What is HTML?": {
    "what": "HTML (HyperText Markup Language) describes the structure and meaning of web content using elements and attributes. It is markup, not a programming language.",
    "use": "Use HTML whenever content needs a meaningful document structure that browsers, search engines and assistive technologies can understand.",
    "syntax": "<element attribute=\"value\">Content</element>",
    "example": "<article><h1>HTML Course</h1><p>Learn semantic structure.</p></article>",
    "conclusion": "Good HTML describes what content is, not how large or colorful it should look."
  },
  "html::HTML Elements & Tags": {
    "what": "An element normally consists of an opening tag, content, and a closing tag; some elements are void and have no closing tag. Nesting creates the document tree.",
    "use": "Use elements to give each piece of content its correct semantic role and keep parent-child relationships valid.",
    "syntax": "<p>Text</p>\n<img src=\"logo.png\" alt=\"Logo\">",
    "example": "<section><h2>Lesson</h2><p>Practice tags and nesting.</p></section>",
    "conclusion": "Learn the element’s meaning first, then its syntax; valid nesting prevents confusing DOM structures."
  },
  "html::Create Your First Page": {
    "what": "A minimal HTML5 page has a doctype, html root, head metadata and body content. This gives the browser a predictable document to parse.",
    "use": "Use this as the starting point for every normal standalone HTML page.",
    "syntax": "<!doctype html>\n<html lang=\"en\">\n<head>...</head>\n<body>...</body>\n</html>",
    "example": "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><title>NextGen</title></head><body><h1>My Course</h1></body></html>",
    "conclusion": "Start with a valid document skeleton before adding page-specific content."
  },
  "html::DOCTYPE, html, head and body": {
    "what": "DOCTYPE selects standards-mode parsing; html is the root; head stores document metadata; body contains visible document content.",
    "use": "Use all four correctly so browsers interpret the document consistently.",
    "syntax": "<!doctype html>\n<html lang=\"en\"><head>...</head><body>...</body></html>",
    "example": "<!doctype html><html lang=\"en\"><head><title>Lesson</title></head><body><h1>Welcome</h1></body></html>",
    "conclusion": "The head describes the document; the body is where user-facing content belongs."
  },
  "html::Title and Metadata": {
    "what": "Metadata describes a document to browsers, search systems and sharing tools. Common pieces include title, charset, viewport and description.",
    "use": "Use metadata to identify the page, support responsive rendering, and provide useful information outside the visible content.",
    "syntax": "<title>Page title</title>\n<meta name=\"description\" content=\"...\">",
    "example": "<head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>HTML Course</title></head>",
    "conclusion": "Metadata is part of a page’s contract with the browser and other consumers."
  },
  "html::Comments and Formatting": {
    "what": "Comments are developer-only notes, while formatting such as indentation makes the source easier to read and maintain. Comments are not visible as page content.",
    "use": "Use comments for non-obvious decisions or section markers, and use consistent indentation for nested markup.",
    "syntax": "<!-- useful developer note -->",
    "example": "<!-- Course navigation -->\n<nav>\n  <a href=\"/courses\">Courses</a>\n</nav>",
    "conclusion": "Readable source reduces mistakes; comments should explain intent, not restate obvious syntax."
  },
  "html::Paths and File Organization": {
    "what": "A relative URL is resolved from the location of the document or stylesheet containing it. ./ means current directory and ../ moves up one level.",
    "use": "Use relative paths for local pages and assets so projects remain portable across machines and hosting environments.",
    "syntax": "./assets/logo.svg\n../images/hero.webp\n/courses",
    "example": "<img src=\"assets/logo.svg\" alt=\"NextGen Academy\"><a href=\"../about.html\">About</a>",
    "conclusion": "When an asset breaks, trace the path from the file containing the URL to the target file one directory at a time."
  },
  "html::Headings and Paragraphs": {
    "what": "Headings form a semantic outline while paragraphs contain ordinary prose. Heading level represents hierarchy, not visual size.",
    "use": "Use h1 for the page’s main topic and h2–h6 for nested sections; use CSS for visual sizing.",
    "syntax": "<h1>Course</h1>\n<h2>HTML</h2>\n<p>Lesson text.</p>",
    "example": "<h1>Frontend Development</h1><h2>HTML</h2><p>Learn semantic markup.</p>",
    "conclusion": "A correct outline remains understandable even before CSS is applied."
  },
  "html::Text Semantics": {
    "what": "Semantic text elements add meaning to words: strong marks importance, em adds emphasis, mark highlights, small represents side notes, and del/ins represent changes.",
    "use": "Use the element whose meaning matches the content instead of styling a generic span merely to look similar.",
    "syntax": "<strong>Important</strong>\n<em>emphasis</em>\n<mark>highlight</mark>",
    "example": "<p><strong>Deadline:</strong> Friday. <em>Read carefully.</em></p>",
    "conclusion": "Semantic text improves meaning, accessibility and maintainability independently of visual styling."
  },
  "html::Line Breaks and Rules": {
    "what": "br creates an intentional line break inside phrasing content; hr represents a thematic change between sections. Neither is a general spacing tool.",
    "use": "Use br for content where a line break is meaningful, and hr when the topic or section changes.",
    "syntax": "Line one<br>Line two\n<hr>",
    "example": "<p>Guntur Campus<br>VVIT</p><hr><h2>Next topic</h2>",
    "conclusion": "Use CSS margin and padding for visual spacing instead of repeated br or hr elements."
  },
  "html::Quotes, Code and Preformatted Text": {
    "what": "blockquote represents longer quotations, q represents short inline quotes, code marks code, and pre preserves whitespace and line breaks.",
    "use": "Use these elements when the meaning or formatting of quoted/code content matters.",
    "syntax": "<blockquote>...</blockquote>\n<pre><code>...</code></pre>",
    "example": "<pre><code>&lt;h1&gt;NextGen&lt;/h1&gt;</code></pre>",
    "conclusion": "Semantic code and quotation markup lets tools distinguish content from ordinary prose."
  },
  "html::Attribute Syntax": {
    "what": "Attributes add configuration or metadata to an element and are written in the opening tag as name-value pairs.",
    "use": "Use supported attributes to configure links, inputs, images, controls and other elements.",
    "syntax": "<a href=\"/courses\" title=\"Courses\">Courses</a>",
    "example": "<img src=\"hero.jpg\" alt=\"Students learning frontend development\">",
    "conclusion": "Know which element owns an attribute; do not invent attributes when a standard one exists."
  },
  "html::id and class": {
    "what": "id identifies one element in a document; class groups reusable elements. Both can be used as CSS or JavaScript hooks.",
    "use": "Use unique ids for one-off targets and classes for reusable components or states.",
    "syntax": "id=\"course\"\nclass=\"course-card featured\"",
    "example": "<article id=\"html-course\" class=\"course-card\"><h2>HTML</h2></article>",
    "conclusion": "A good selector strategy stays reusable: classes for patterns, ids for unique relationships or targets."
  },
  "html::title, lang and dir": {
    "what": "Global attributes provide document-wide context: lang declares language and dir declares text direction; title can add supplementary context.",
    "use": "Use them to improve accessibility, localization and user understanding of controls or documents.",
    "syntax": "<html lang=\"en\" dir=\"ltr\">\n<button title=\"Save progress\">Save</button>",
    "example": "<html lang=\"en\"><body><button title=\"Save progress\">Save</button></body></html>",
    "conclusion": "Context attributes are small but important signals to browsers, assistive technologies and users."
  },
  "html::Boolean and Data Attributes": {
    "what": "Boolean attributes are enabled by their presence; data-* attributes store custom application metadata without inventing non-standard attributes.",
    "use": "Use required/disabled/checked and similar booleans according to their native semantics, and data-* for small UI metadata.",
    "syntax": "<input required>\n<button data-course-id=\"html-101\">Save</button>",
    "example": "<button type=\"button\" disabled data-action=\"save\">Save</button>",
    "conclusion": "Prefer native attributes for native behaviour and reserve data-* for application-specific data."
  },
  "html::Anchor Element and href": {
    "what": "The anchor element creates navigation. href identifies the destination and can point to a route, file, URL, email address or fragment.",
    "use": "Use anchors for navigation and meaningful link text so users know where the action goes.",
    "syntax": "<a href=\"/courses\">Courses</a>",
    "example": "<a href=\"/courses/frontend#html\">Open HTML lessons</a>",
    "conclusion": "A link changes location; a button performs an action. Choosing the right element matters."
  },
  "html::Relative and Absolute URLs": {
    "what": "Relative URLs resolve from the current document location; absolute URLs include the full scheme and host. Root-relative URLs start at the site root.",
    "use": "Choose relative URLs for portable local project relationships and absolute URLs when linking to a specific external origin.",
    "syntax": "assets/logo.svg\n/courses\nhttps://example.com/courses",
    "example": "<a href=\"../about.html\">About</a><a href=\"https://example.com\">External</a>",
    "conclusion": "URL choice should reflect ownership, deployment structure and whether the destination is external."
  },
  "html::Page Sections and Anchors": {
    "what": "A fragment identifier after # targets an element whose id matches the fragment. This enables in-page navigation.",
    "use": "Use anchors for long pages such as documentation, course lessons and FAQs.",
    "syntax": "<a href=\"#projects\">Projects</a>\n<section id=\"projects\">...</section>",
    "example": "<nav><a href=\"#syllabus\">Syllabus</a></nav><section id=\"syllabus\"><h2>Syllabus</h2></section>",
    "conclusion": "Fragment navigation is simple, fast and semantic when the target has a stable id."
  },
  "html::Navigation Menus": {
    "what": "A navigation menu groups important navigation links, usually inside a nav landmark. It communicates a site’s information architecture.",
    "use": "Use nav for major navigation regions and clear link text for destinations.",
    "syntax": "<nav aria-label=\"Primary\"><a href=\"/\">Home</a></nav>",
    "example": "<nav aria-label=\"Course navigation\"><a href=\"/courses\">Courses</a><a href=\"/practice\">Practice</a></nav>",
    "conclusion": "Navigation is easier to understand when links describe destinations and the nav landmark has a useful label when needed."
  },
  "html::Images with img": {
    "what": "img embeds an image resource. src identifies the resource and alt provides a text alternative when the image conveys information.",
    "use": "Use img for a normal image, logo, screenshot or illustration that belongs in the document.",
    "syntax": "<img src=\"hero.jpg\" alt=\"Course dashboard preview\">",
    "example": "<img src=\"project.png\" alt=\"Student project dashboard showing 80% progress\" loading=\"lazy\">",
    "conclusion": "The image source loads the pixels; alt communicates purpose to users who cannot see them."
  },
  "html::Figure and Figcaption": {
    "what": "figure groups self-contained media or content with an optional figcaption that describes or labels it.",
    "use": "Use it for screenshots, diagrams, charts, code samples or other content that benefits from a caption relationship.",
    "syntax": "<figure><img ...><figcaption>Caption</figcaption></figure>",
    "example": "<figure><img src=\"dashboard.png\" alt=\"Course dashboard\"><figcaption>Student progress dashboard</figcaption></figure>",
    "conclusion": "Figure expresses a content unit; figcaption explains or labels that unit."
  },
  "html::Picture and Source": {
    "what": "picture lets the browser choose among alternative image sources, often for art direction or format/viewport differences. source provides candidate resources and conditions.",
    "use": "Use picture when the same content needs different image resources; use CSS alone for simple layout sizing.",
    "syntax": "<picture><source media=\"(min-width:800px)\" srcset=\"wide.webp\"><img src=\"small.webp\" alt=\"...\"></picture>",
    "example": "<picture><source media=\"(min-width:900px)\" srcset=\"hero-wide.webp\"><img src=\"hero-mobile.webp\" alt=\"Frontend students learning\"></picture>",
    "conclusion": "Keep a valid img fallback inside picture so the image still has semantics and a fallback resource."
  },
  "html::Image Best Practices": {
    "what": "Image quality is a balance between dimensions, format, compression, loading strategy and accessibility. Oversized images waste bandwidth.",
    "use": "Use appropriately sized modern formats, meaningful alt text, lazy loading for below-the-fold images, and responsive sources when useful.",
    "syntax": "<img src=\"hero.webp\" alt=\"...\" loading=\"lazy\" width=\"800\" height=\"450\">",
    "example": "<img src=\"course.webp\" alt=\"Frontend course dashboard\" width=\"800\" height=\"450\" loading=\"lazy\">",
    "conclusion": "Optimize the resource without sacrificing the information the image is meant to communicate."
  },
  "html::Unordered Lists": {
    "what": "ul represents a collection where item order is not inherently meaningful; each direct item is normally li.",
    "use": "Use it for feature lists, navigation lists, requirements and unordered collections.",
    "syntax": "<ul><li>HTML</li><li>CSS</li></ul>",
    "example": "<ul><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>",
    "conclusion": "Choose ul when rearranging the items would not change their meaning."
  },
  "html::Ordered Lists": {
    "what": "ol represents a sequence where order matters, and li represents each step.",
    "use": "Use it for instructions, rankings, procedures and ordered learning paths.",
    "syntax": "<ol><li>Learn</li><li>Practice</li></ol>",
    "example": "<ol><li>Read the theory</li><li>Complete the MCQ</li><li>Build the challenge</li></ol>",
    "conclusion": "The list type communicates whether sequence is part of the meaning."
  },
  "html::Description Lists": {
    "what": "dl pairs terms with descriptions using dt and dd. It is useful for glossaries and key-value-like descriptive content.",
    "use": "Use it when each label naturally explains a corresponding term or value.",
    "syntax": "<dl><dt>HTML</dt><dd>Markup language</dd></dl>",
    "example": "<dl><dt>Duration</dt><dd>20 minutes</dd><dt>Level</dt><dd>Beginner</dd></dl>",
    "conclusion": "Use description lists for relationships of term → description, not ordinary bullet lists."
  },
  "html::Nested Lists": {
    "what": "A nested list places a new ul/ol inside an li to represent hierarchy.",
    "use": "Use it when a list item contains meaningful sub-items such as course modules and lessons.",
    "syntax": "<ul><li>Module<ul><li>Lesson</li></ul></li></ul>",
    "example": "<ol><li>Frontend<ul><li>HTML</li><li>CSS</li></ul></li></ol>",
    "conclusion": "Nesting should mirror the information hierarchy, not be used merely to indent text."
  },
  "html::Table Basics": {
    "what": "A table represents data relationships across rows and columns. td contains data cells and tr creates rows.",
    "use": "Use tables for genuinely tabular information such as schedules, marks and progress—not page layout.",
    "syntax": "<table><tr><td>HTML</td><td>80%</td></tr></table>",
    "example": "<table><tr><th>Course</th><th>Progress</th></tr><tr><td>HTML</td><td>80%</td></tr></table>",
    "conclusion": "If users need to compare values by row and column, a table may be the right semantic model."
  },
  "html::Table Headers and Caption": {
    "what": "caption names a table and th identifies header cells, making the data relationships clearer to users and assistive technologies.",
    "use": "Use them whenever a table communicates structured information.",
    "syntax": "<table><caption>Course Progress</caption><tr><th>Course</th><th>Progress</th></tr></table>",
    "example": "<table><caption>Frontend Progress</caption><tr><th scope=\"col\">Course</th><th scope=\"col\">Progress</th></tr></table>",
    "conclusion": "A table should explain itself: name it and identify what each column or row means."
  },
  "html::thead, tbody and tfoot": {
    "what": "These row groups separate table header, body and footer content. They improve structure and make complex tables easier to reason about.",
    "use": "Use them for tables with clear header/data/summary regions.",
    "syntax": "<table><thead>...</thead><tbody>...</tbody><tfoot>...</tfoot></table>",
    "example": "<table><thead><tr><th>Course</th><th>Score</th></tr></thead><tbody><tr><td>HTML</td><td>92</td></tr></tbody><tfoot><tr><th>Total</th><th>92</th></tr></tfoot></table>",
    "conclusion": "Group table rows according to their semantic role rather than relying on visual styling."
  },
  "html::colspan and rowspan": {
    "what": "colspan lets one cell span multiple columns; rowspan lets it span multiple rows. They change the table’s cell geometry.",
    "use": "Use spanning cells only when the underlying data really has a grouped relationship.",
    "syntax": "<td colspan=\"2\">Total</td>\n<td rowspan=\"2\">Frontend</td>",
    "example": "<tr><th colspan=\"2\">Frontend Progress</th></tr><tr><td>HTML</td><td>80%</td></tr>",
    "conclusion": "Spans should clarify relationships; complicated spans require careful header associations."
  },
  "html::Audio": {
    "what": "audio embeds an audio resource such as a lesson narration or podcast. controls gives the user playback controls; source can list formats.",
    "use": "Use it when sound is part of the content and give users control instead of surprising autoplay.",
    "syntax": "<audio controls><source src=\"lesson.mp3\" type=\"audio/mpeg\"></audio>",
    "example": "<audio controls><source src=\"html-intro.mp3\" type=\"audio/mpeg\">Your browser does not support audio.</audio>",
    "conclusion": "Provide controls and useful alternatives; media should never be the only way to access important information."
  },
  "html::Video": {
    "what": "video embeds visual media. controls exposes playback controls, poster supplies a preview image, and source can provide media formats.",
    "use": "Use video for tutorials, demos and course lessons; add captions/transcripts when spoken information matters.",
    "syntax": "<video controls poster=\"lesson.jpg\"><source src=\"lesson.mp4\" type=\"video/mp4\"></video>",
    "example": "<video controls poster=\"html-video.jpg\"><source src=\"html-basics.mp4\" type=\"video/mp4\">Your browser does not support video.</video>",
    "conclusion": "A production video needs controls, appropriate fallback handling and accessible alternatives for important audio content."
  },
  "html::Iframes": {
    "what": "iframe embeds another browsing context inside the current page. It should have a meaningful title and a deliberately chosen source.",
    "use": "Use it for trusted embedded documents, maps or external widgets when an embed is actually needed.",
    "syntax": "<iframe src=\"...\" title=\"Course preview\"></iframe>",
    "example": "<iframe src=\"https://example.com\" title=\"Course resource preview\" loading=\"lazy\"></iframe>",
    "conclusion": "An iframe is a separate browsing context; treat its source and permissions as a trust boundary."
  },
  "html::Media Accessibility": {
    "what": "Accessible media gives people alternatives or controls: captions for spoken video, transcripts for audio, clear controls, and meaningful fallback text.",
    "use": "Use these techniques whenever media carries learning or task-critical information.",
    "syntax": "<video controls><track kind=\"captions\" src=\"lesson.vtt\" srclang=\"en\" label=\"English\"></video>",
    "example": "<video controls><source src=\"lesson.mp4\" type=\"video/mp4\"><track kind=\"captions\" src=\"lesson-en.vtt\" srclang=\"en\" label=\"English\"></video>",
    "conclusion": "Accessible media preserves the lesson even when a learner cannot hear, see, or load the original media."
  },
  "html::Div as a Generic Container": {
    "what": "div is a generic block container with no built-in semantic meaning. It is useful when no more meaningful element fits.",
    "use": "Use div for grouping needed by layout or scripting after checking whether a semantic element describes the content better.",
    "syntax": "<div class=\"card\">...</div>",
    "example": "<div class=\"course-card\"><h2>HTML</h2><p>80% complete</p></div>",
    "conclusion": "div is a neutral building block, not a replacement for semantic HTML."
  },
  "html::Span for Inline Content": {
    "what": "span is a generic inline container with no inherent meaning. It is useful for styling or scripting a small part of text.",
    "use": "Use it when the content needs a hook but no semantic element is appropriate.",
    "syntax": "<span class=\"status\">Completed</span>",
    "example": "<p>Progress: <span class=\"status\">Completed</span></p>",
    "conclusion": "Prefer a meaningful semantic element when one exists; use span as a neutral inline hook."
  },
  "html::Block and Inline Thinking": {
    "what": "Block-level layout and inline formatting describe how content participates in normal flow; modern CSS can change display behaviour. HTML semantics should not be chosen from visual display alone.",
    "use": "Use the correct semantic element first, then use CSS display to control layout.",
    "syntax": "display: block;\ndisplay: inline;\ndisplay: inline-block;",
    "example": "<a class=\"badge\" href=\"/courses\">Course</a>\n<style>.badge{display:inline-block;padding:.5rem}</style>",
    "conclusion": "Semantic HTML and CSS layout are separate decisions: choose meaning in HTML, presentation in CSS."
  },
  "html::Reusable Content Patterns": {
    "what": "Reusable content patterns are consistent semantic structures for repeated UI such as cards, alerts, course rows and navigation items.",
    "use": "Use a stable structure and reusable classes so new content can be added without duplicating unrelated markup.",
    "syntax": "<article class=\"course-card\"><h2>...</h2><p>...</p></article>",
    "example": "<article class=\"course-card\"><h2>HTML</h2><p>80% complete</p><a href=\"/html\">Continue</a></article>",
    "conclusion": "Reusability comes from a clear content contract and consistent structure, not from copying large blocks blindly."
  },
  "html::header and nav": {
    "what": "header introduces introductory content for a page or section; nav identifies a major navigation region.",
    "use": "Use header for branding/intro and nav for grouped navigation links.",
    "syntax": "<header>...</header>\n<nav aria-label=\"Primary\">...</nav>",
    "example": "<header><h1>NextGen Academy</h1><nav aria-label=\"Primary\"><a href=\"/courses\">Courses</a></nav></header>",
    "conclusion": "Landmarks make page structure easier to navigate and understand."
  },
  "html::main, section and article": {
    "what": "main contains the primary unique content; section groups a thematic region; article represents a self-contained composition.",
    "use": "Use them to model the information architecture of a page rather than using div for every region.",
    "syntax": "<main><section>...</section><article>...</article></main>",
    "example": "<main><section><h2>Courses</h2><article><h3>HTML</h3><p>Course overview</p></article></section></main>",
    "conclusion": "Choose the element from the content relationship: page main content, thematic section, or standalone composition."
  },
  "html::aside and footer": {
    "what": "aside contains tangential/supporting content; footer contains closing information for a page or section.",
    "use": "Use aside for related resources and footer for ownership, secondary links or closing metadata.",
    "syntax": "<aside>...</aside>\n<footer>...</footer>",
    "example": "<aside><h2>Related</h2><a href=\"/resources\">Resources</a></aside><footer><p>© NextGen Academy</p></footer>",
    "conclusion": "Semantic regions make supporting and closing content discoverable without changing its visual design."
  },
  "html::Build a Semantic Page": {
    "what": "A semantic page combines landmarks and content elements into a coherent information architecture.",
    "use": "Use a page plan first, then select elements by meaning and test the outline without CSS.",
    "syntax": "<header>...<nav>...</nav></header><main>...</main><footer>...</footer>",
    "example": "<header><h1>NextGen</h1><nav>...</nav></header><main><article>...</article><aside>...</aside></main><footer>...</footer>",
    "conclusion": "A strong semantic page is understandable from its HTML structure alone."
  },
  "html::Form and Label": {
    "what": "form groups controls for user input; label gives a control an explicit accessible name. for on label matches the control id.",
    "use": "Use labels for every user-editable control and choose a form boundary that represents the task.",
    "syntax": "<label for=\"email\">Email</label>\n<input id=\"email\" name=\"email\">",
    "example": "<form><label for=\"email\">Email</label><input id=\"email\" name=\"email\" type=\"email\"><button type=\"submit\">Join</button></form>",
    "conclusion": "A label is not decoration: it is the control’s human-readable name and improves usability and accessibility."
  },
  "html::Text Inputs": {
    "what": "input type text collects short single-line text. name identifies the field when form data is submitted; id connects labels.",
    "use": "Use the most specific input type that matches the data, falling back to text for ordinary strings.",
    "syntax": "<input type=\"text\" id=\"name\" name=\"name\">",
    "example": "<label for=\"name\">Full name</label><input id=\"name\" name=\"name\" type=\"text\" autocomplete=\"name\">",
    "conclusion": "Correct input attributes improve keyboard behaviour, validation and data handling."
  },
  "html::Textarea, Select and Option": {
    "what": "textarea collects multi-line text; select presents a controlled list; option defines each selectable value.",
    "use": "Use textarea for longer messages and select when users should choose from a known set.",
    "syntax": "<textarea name=\"message\"></textarea>\n<select name=\"track\"><option value=\"html\">HTML</option></select>",
    "example": "<label for=\"track\">Track</label><select id=\"track\" name=\"track\"><option value=\"html\">HTML</option><option value=\"css\">CSS</option></select>",
    "conclusion": "The control should match the shape of the data: free text, long text, or constrained choices."
  },
  "html::Buttons": {
    "what": "button represents an action. Its type controls form behaviour: submit submits, reset resets, and button is a neutral action.",
    "use": "Use buttons for actions such as save, open, toggle and submit; do not use anchors merely because they look clickable.",
    "syntax": "<button type=\"button\">Save</button>\n<button type=\"submit\">Join</button>",
    "example": "<form><button type=\"submit\">Create account</button><button type=\"button\">Cancel</button></form>",
    "conclusion": "Always choose an explicit button type inside forms to avoid accidental submissions."
  },
  "html::Radio and Checkbox": {
    "what": "Radio buttons select one option from a named group; checkboxes allow independent boolean choices.",
    "use": "Use radio when choices are mutually exclusive and checkbox when each option can be independently selected.",
    "syntax": "<input type=\"radio\" name=\"track\" value=\"html\">\n<input type=\"checkbox\" name=\"terms\">",
    "example": "<fieldset><legend>Track</legend><label><input type=\"radio\" name=\"track\" value=\"html\"> HTML</label><label><input type=\"radio\" name=\"track\" value=\"css\"> CSS</label></fieldset>",
    "conclusion": "Grouping and naming controls correctly determines their interaction and submitted data."
  },
  "html::Date, Number, File and Search": {
    "what": "Specialized input types communicate expected data and enable browser-specific controls and validation.",
    "use": "Use the type that matches the data so keyboards, validation and user agents can assist the learner.",
    "syntax": "<input type=\"date\">\n<input type=\"number\" min=\"0\" max=\"100\">\n<input type=\"file\">\n<input type=\"search\">",
    "example": "<label for=\"score\">Score</label><input id=\"score\" name=\"score\" type=\"number\" min=\"0\" max=\"100\">",
    "conclusion": "Input type is part of the form’s data contract; choose it deliberately instead of validating everything as text."
  },
  "html::required, min, max and length": {
    "what": "Native constraints let the browser reject invalid values before submission. required checks presence; min/max constrain numbers; minlength/maxlength constrain text length.",
    "use": "Use native constraints for immediate, declarative validation, while still validating on the server for security.",
    "syntax": "<input required minlength=\"3\" maxlength=\"30\">\n<input type=\"number\" min=\"0\" max=\"100\">",
    "example": "<input id=\"score\" type=\"number\" min=\"0\" max=\"100\" required>",
    "conclusion": "Native validation improves UX, but it is not a security boundary by itself."
  },
  "html::pattern, autocomplete and disabled states": {
    "what": "pattern validates text against a regular expression; autocomplete provides hints for saved user data; disabled prevents interaction and submission for that control.",
    "use": "Use these attributes to improve form UX and enforce simple format rules where appropriate.",
    "syntax": "<input pattern=\"[A-Za-z ]{2,40}\" autocomplete=\"name\">\n<button disabled>Save</button>",
    "example": "<input id=\"code\" name=\"code\" pattern=\"[A-Z]{3}-[0-9]{3}\" autocomplete=\"off\">",
    "conclusion": "Use constraints that reflect real data, and never disable a control without a clear user-facing reason."
  },
  "html::details and summary": {
    "what": "details creates a native disclosure widget; summary is the visible control that toggles it.",
    "use": "Use it for FAQs, optional explanations and compact sections that learners may open when needed.",
    "syntax": "<details><summary>Question</summary><p>Answer</p></details>",
    "example": "<details><summary>What is semantic HTML?</summary><p>Markup whose elements communicate meaning.</p></details>",
    "conclusion": "Native disclosure gives you keyboard interaction and state semantics without rebuilding a toggle from scratch."
  },
  "html::dialog": {
    "what": "dialog represents a modal or non-modal dialog. Its open state is controlled by the dialog APIs or markup.",
    "use": "Use it for confirmations, focused forms or temporary decisions that should be separate from the main flow.",
    "syntax": "<dialog id=\"confirm\"><p>Reset?</p><button>Cancel</button></dialog>\n<script>confirm.showModal()</script>",
    "example": "<dialog id=\"resetDialog\"><form method=\"dialog\"><p>Reset progress?</p><button value=\"cancel\">Cancel</button><button value=\"confirm\">Reset</button></form></dialog>",
    "conclusion": "A dialog should have a clear purpose, focus behaviour and a way to close it."
  },
  "html::progress and meter": {
    "what": "progress represents completion of a task; meter represents a scalar measurement within a known range. They are related but not interchangeable.",
    "use": "Use progress for lesson completion and meter for values such as score, capacity or rating when the range has meaning.",
    "syntax": "<progress value=\"72\" max=\"100\">72%</progress>\n<meter min=\"0\" max=\"100\" value=\"85\">85</meter>",
    "example": "<label>Lesson progress <progress value=\"72\" max=\"100\">72%</progress></label><meter min=\"0\" max=\"100\" value=\"85\">85</meter>",
    "conclusion": "Choose the element from the meaning of the measurement, not just from how you want it to look."
  },
  "html::time, abbr and data": {
    "what": "time marks dates/times, abbr identifies an abbreviation, and data pairs human-readable content with a machine-readable value.",
    "use": "Use them when machines or assistive technologies benefit from explicit representations of the content.",
    "syntax": "<time datetime=\"2026-09-17\">17 Sep 2026</time>\n<abbr title=\"HyperText Markup Language\">HTML</abbr>",
    "example": "<p>Next lesson: <time datetime=\"2026-09-18T10:00\">tomorrow at 10:00</time></p><p><abbr title=\"HyperText Markup Language\">HTML</abbr></p>",
    "conclusion": "Semantic data is useful when the human text and machine value need a clear relationship."
  },
  "html::Heading Hierarchy": {
    "what": "A heading hierarchy creates a navigable outline. Levels should reflect nesting: h1 for the main topic, then h2 sections and deeper headings as needed.",
    "use": "Use it for long lessons, documentation and dashboards so learners can scan structure before reading details.",
    "syntax": "<h1>HTML</h1><h2>Forms</h2><h3>Validation</h3>",
    "example": "<h1>HTML Forms</h1><h2>Controls</h2><h3>Text inputs</h3>",
    "conclusion": "Never choose a heading level only because its default font size looks right; style it with CSS."
  },
  "html::Accessible Images and Links": {
    "what": "Accessible images need useful alternatives when meaningful; links need descriptive names that make sense out of context.",
    "use": "Use alt text to communicate image purpose and link text to communicate destination.",
    "syntax": "<img src=\"...\" alt=\"Course dashboard\">\n<a href=\"/courses\">Frontend courses</a>",
    "example": "<a href=\"/courses/html\"><img src=\"html.svg\" alt=\"\">HTML course</a>",
    "conclusion": "Accessibility is often achieved by choosing native semantics and providing the missing human context."
  },
  "html::Accessible Forms": {
    "what": "Accessible forms have visible or programmatic labels, logical grouping, clear errors and controls that can be operated with keyboard and assistive technology.",
    "use": "Use label, fieldset/legend, native input types and clear validation messages.",
    "syntax": "<label for=\"email\">Email</label><input id=\"email\" name=\"email\" aria-describedby=\"email-help\">",
    "example": "<label for=\"email\">Email</label><input id=\"email\" name=\"email\" type=\"email\" required aria-describedby=\"email-help\"><small id=\"email-help\">Use your college email.</small>",
    "conclusion": "Good form accessibility starts with native controls and clear relationships before ARIA is considered."
  },
  "html::Keyboard and ARIA Basics": {
    "what": "Keyboard accessibility means interactive controls can be reached and operated without a mouse. ARIA supplements semantics when native HTML cannot express a needed state or relationship.",
    "use": "Prefer native button, a, input and other controls; add ARIA only when it accurately communicates missing information.",
    "syntax": "<button aria-expanded=\"false\">Menu</button>",
    "example": "<button type=\"button\" aria-expanded=\"false\" aria-controls=\"menu\">Courses</button><ul id=\"menu\" hidden>...</ul>",
    "conclusion": "Native HTML should be the first accessibility tool; ARIA is not a substitute for correct elements."
  },
  "html::Title and Meta Description": {
    "what": "The title is the document’s primary browser/search label; meta description provides a concise description that may be used by search systems.",
    "use": "Use a unique, accurate title and description for each important page.",
    "syntax": "<title>HTML Forms | NextGen Academy</title>\n<meta name=\"description\" content=\"Learn accessible HTML forms...\">",
    "example": "<title>HTML Audio & Video | NextGen Academy</title><meta name=\"description\" content=\"Learn to embed accessible audio and video in HTML.\">",
    "conclusion": "Metadata should describe the actual page rather than repeating a generic site slogan."
  },
  "html::Semantic Content for SEO": {
    "what": "Search engines can understand content more reliably when headings, landmarks, links and structured text reflect the real information hierarchy.",
    "use": "Use semantic HTML to make content understandable to both people and machines; SEO should not drive meaningless markup.",
    "syntax": "<main><article><h1>HTML Forms</h1><p>...</p></article></main>",
    "example": "<article><h1>How to Build an Accessible Signup Form</h1><p>Use labels and native controls.</p></article>",
    "conclusion": "Clear information architecture helps both discoverability and human comprehension."
  },
  "html::Canonical and Robots Awareness": {
    "what": "A canonical link indicates the preferred URL for substantially duplicate pages; robots directives communicate crawl/index preferences. They are signals, not magic ranking controls.",
    "use": "Use canonical URLs when duplicate URL variants represent the same content and robots rules when pages genuinely should be treated differently by crawlers.",
    "syntax": "<link rel=\"canonical\" href=\"https://example.com/courses/html\">\n<meta name=\"robots\" content=\"noindex\">",
    "example": "<link rel=\"canonical\" href=\"https://nextgen.example/courses/frontend/html\">",
    "conclusion": "Metadata should match the actual URL strategy; never hide important pages accidentally with noindex."
  },
  "html::Social Metadata Basics": {
    "what": "Social metadata such as Open Graph and Twitter/X card tags describes how a shared URL should appear in social previews.",
    "use": "Use accurate title, description and image metadata on public pages that students may share.",
    "syntax": "<meta property=\"og:title\" content=\"HTML Course\">\n<meta property=\"og:description\" content=\"...\">",
    "example": "<meta property=\"og:title\" content=\"NextGen HTML Course\"><meta property=\"og:image\" content=\"https://example.com/html-card.png\">",
    "conclusion": "Social metadata improves link previews but does not replace the page’s normal title and content."
  },
  "html::Clean HTML": {
    "what": "Clean HTML is valid, semantic, consistently indented and free from unnecessary wrappers or duplicated structure.",
    "use": "Use it to keep pages maintainable as teams add styles, scripts and features.",
    "syntax": "<main>\n  <section>\n    <h2>...</h2>\n  </section>\n</main>",
    "example": "<main><section><h2>Course progress</h2><p>72% complete.</p></section></main>",
    "conclusion": "Clean markup lowers the cost of future changes and makes bugs easier to locate."
  },
  "html::Loading and Resource Hints": {
    "what": "Resource loading strategy affects how quickly important content appears. preload, preconnect and lazy loading can guide the browser when used for the right resources.",
    "use": "Use hints only when you know which resources are important and expensive; avoid adding hints everywhere.",
    "syntax": "<link rel=\"preconnect\" href=\"https://fonts.example\">\n<img loading=\"lazy\" src=\"...\">",
    "example": "<link rel=\"preconnect\" href=\"https://cdn.example.com\"><img src=\"hero.webp\" alt=\"Course hero\" width=\"1200\" height=\"630\">",
    "conclusion": "Performance comes from prioritizing critical resources and measuring the result, not from adding every possible hint."
  },
  "html::Validation and Browser DevTools": {
    "what": "HTML validation catches structural mistakes; DevTools lets you inspect the parsed DOM, network requests, accessibility and computed behaviour.",
    "use": "Use validation for standards-oriented checks and DevTools for real browser evidence when a page behaves unexpectedly.",
    "syntax": "Inspect: Elements → Console → Network → Accessibility",
    "example": "Open DevTools, inspect the broken image request in Network, then check the HTML path in Elements.",
    "conclusion": "Validate first, inspect runtime behaviour second, and use evidence rather than guessing."
  },
  "html::Security-Aware Markup": {
    "what": "HTML participates in security boundaries through navigation targets, embeds, forms and content handling. Markup can reduce accidental trust or data exposure.",
    "use": "Use safe external-link relationships, trusted iframe sources and appropriate form/action design.",
    "syntax": "<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">External</a>",
    "example": "<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">Open resource</a>",
    "conclusion": "Security-aware markup does not make a site secure by itself; it reduces avoidable browser-side risks."
  },
  "html::Broken Nesting": {
    "what": "Broken nesting occurs when tags close in the wrong order or content is placed where the HTML parser cannot preserve the intended structure.",
    "use": "Use valid parent-child relationships and inspect the parsed DOM when the browser rearranges markup unexpectedly.",
    "syntax": "<p><strong>Text</strong></p>",
    "example": "<!-- Correct --> <p><strong>Important</strong> lesson</p>",
    "conclusion": "If the rendered DOM differs from the source you wrote, inspect the parsed tree instead of assuming the browser followed the source literally."
  },
  "html::Broken Paths": {
    "what": "A broken path is usually a URL-resolution or filename problem that produces a missing resource such as a 404.",
    "use": "Use browser Network/Console tools and trace relative paths from the referencing file.",
    "syntax": "src=\"../assets/logo.svg\"",
    "example": "<img src=\"../assets/logo.svg\" alt=\"NextGen logo\">",
    "conclusion": "Debug paths from the actual file location and deployment structure, not from your editor’s project root assumption."
  },
  "html::Form Debugging": {
    "what": "Form debugging means checking control names, labels, values, validation state, submit events and the resulting request or prevented submission.",
    "use": "Use DevTools and small tests to isolate whether the problem is markup, validation, event handling or server processing.",
    "syntax": "form.addEventListener(\"submit\", e => { ... })",
    "example": "<form id=\"signup\"><label for=\"email\">Email</label><input id=\"email\" name=\"email\" required></form>",
    "conclusion": "Debug one layer at a time: DOM → constraint validation → submit event → network request."
  },
  "html::Final HTML Checklist": {
    "what": "A production-ready HTML page should have valid structure, semantic landmarks, accessible names, correct links/assets, useful metadata and tested forms/media.",
    "use": "Use a checklist before publishing or handing markup to CSS/JavaScript work.",
    "syntax": "doctype + lang + metadata + semantics + accessibility + validation",
    "example": "Check: doctype, lang, title, headings, labels, alt text, links, media, forms, validation.",
    "conclusion": "Quality is the sum of small structural decisions; a checklist prevents easy-to-miss regressions."
  },
  "html::Project 1: Personal Profile": {
    "what": "A profile page combines headings, image, links, lists and semantic sections into a small but complete document.",
    "use": "Use it to practice turning content requirements into a semantic page structure.",
    "syntax": "<header>...</header><main><section>...</section></main>",
    "example": "<main><h1>Shaik</h1><p>Frontend learner</p><ul><li>HTML</li><li>CSS</li></ul></main>",
    "conclusion": "A project is successful when the HTML remains understandable without visual styling."
  },
  "html::Project 2: College Timetable": {
    "what": "A timetable is structured data where rows and columns represent days, periods or subjects.",
    "use": "Use a table with caption and headers rather than manually spaced text.",
    "syntax": "<table><caption>Timetable</caption>...</table>",
    "example": "<table><caption>Monday Schedule</caption><tr><th>Time</th><th>Subject</th></tr><tr><td>10:00</td><td>DBMS</td></tr></table>",
    "conclusion": "Let the table semantics express relationships so users can compare schedule data reliably."
  },
  "html::Project 3: Registration Form": {
    "what": "A registration form combines labels, controls, constraints and clear actions into a complete user input flow.",
    "use": "Use native form semantics first, then add validation and feedback.",
    "syntax": "<form><label ...><input ... required><button type=\"submit\">...</button></form>",
    "example": "<form><label for=\"name\">Name</label><input id=\"name\" name=\"name\" required><button type=\"submit\">Register</button></form>",
    "conclusion": "A good form communicates what to enter, accepts valid data, and clearly explains invalid input."
  },
  "html::Project 4: Multi-page College Site": {
    "what": "A multi-page site is an information architecture problem: pages need consistent navigation and correct relative/absolute links.",
    "use": "Use shared navigation patterns, semantic page structure and predictable URLs.",
    "syntax": "<nav><a href=\"index.html\">Home</a><a href=\"courses.html\">Courses</a></nav>",
    "example": "<nav aria-label=\"College\"><a href=\"index.html\">Home</a><a href=\"departments.html\">Departments</a></nav>",
    "conclusion": "Consistency across pages matters as much as the markup of any single page."
  },
  "html::Plan the Website": {
    "what": "Planning turns requirements into page hierarchy, content relationships, navigation and component candidates before code is written.",
    "use": "Use a sitemap and content outline to reduce structural rework later.",
    "syntax": "Requirement → sitemap → page outline → semantic elements → implementation",
    "example": "Home → Courses → HTML Course → Lesson; each page gets a clear main heading and navigation.",
    "conclusion": "Plan information architecture before styling; it makes later HTML, CSS and JavaScript decisions easier."
  },
  "html::Build the HTML": {
    "what": "Building HTML means translating the planned information architecture into semantic elements, attributes and accessible relationships.",
    "use": "Use the plan as a contract, then validate and inspect the result as you build.",
    "syntax": "<header>...<nav>...</nav></header><main>...</main><footer>...</footer>",
    "example": "<main><article><h1>Frontend Course</h1><p>Learn by building.</p></article></main>",
    "conclusion": "Build in meaningful regions and verify structure continuously instead of fixing everything at the end."
  },
  "html::Audit and Improve": {
    "what": "An HTML audit checks structure, semantics, accessibility, metadata, links, forms, media and maintainability against requirements.",
    "use": "Use it before release and after major content changes.",
    "syntax": "Audit → fix → validate → inspect → retest",
    "example": "Run a heading check, test keyboard navigation, inspect broken links and validate the document.",
    "conclusion": "Improvement is evidence-driven: identify a concrete issue, make one change, then verify it."
  },
  "html::HTML Mastery Assessment": {
    "what": "Mastery means choosing semantic elements correctly, writing valid markup, explaining browser behaviour and solving unfamiliar page-structure tasks.",
    "use": "Use it as a final synthesis rather than a syntax-memory test.",
    "syntax": "Requirement → semantic model → markup → validate → explain",
    "example": "Given a course dashboard brief, design its landmarks, headings, form controls, tables and media before coding.",
    "conclusion": "If you can explain why each element exists and adapt the structure to a new problem, the skill is transferable."
  },
  "css::CSS syntax & selectors": {
    "what": "A CSS rule has a selector and a declaration block containing property-value declarations. Selectors determine which elements receive the declarations.",
    "use": "Use selectors to target semantic components and states while keeping rules predictable.",
    "syntax": "selector { property: value; }",
    "example": ".course-card { padding: 1rem; border: 1px solid #cbd5e1; }",
    "conclusion": "Separate selection from styling: first identify the element/state, then declare the presentation."
  },
  "css::Inline, internal & external CSS": {
    "what": "CSS can be placed on an element, inside a style block, or in an external stylesheet. The choice affects reuse, maintainability and cascade context.",
    "use": "Prefer external stylesheets for reusable application styling; inline styles are best reserved for truly dynamic or isolated values.",
    "syntax": "<link rel=\"stylesheet\" href=\"styles.css\">\n<style>...</style>\nstyle=\"color:red\"",
    "example": "<link rel=\"stylesheet\" href=\"styles.css\">",
    "conclusion": "For a real course platform, external CSS keeps component styles maintainable and reusable."
  },
  "css::Cascade and inheritance": {
    "what": "The cascade decides which declarations win using origin/importance, cascade layers, specificity and source order; some properties inherit from ancestors.",
    "use": "Use the cascade deliberately rather than fighting it with increasingly specific selectors.",
    "syntax": "body { color: ... }\n.card { color: ... }",
    "example": ".page { color: #334155; } .course-card { color: #0f172a; }",
    "conclusion": "Debug the cascade in order: origin/layer/importance → specificity → source order; inheritance fills in only where appropriate."
  },
  "css::First responsive card": {
    "what": "A responsive card uses flexible sizing, content-aware spacing and media rules so it remains usable across viewport widths.",
    "use": "Use it as the first practical exercise in responsive layout thinking.",
    "syntax": ".card { width: min(100%, 420px); padding: 1rem; }",
    "example": ".card{width:min(100%,420px);padding:1rem;border-radius:12px;}",
    "conclusion": "Responsive CSS starts with constraints that let content breathe, not with fixed pixel dimensions everywhere."
  },
  "css::Element, class & ID selectors": {
    "what": "Element selectors target all matching elements, classes target reusable groups, and IDs target a unique element.",
    "use": "Use classes for component styles and states; IDs are usually for unique hooks/relationships rather than reusable styling.",
    "syntax": "article {}\n.course-card {}\n#hero {}",
    "example": ".course-card { border-radius: 12px; } .course-card.featured { border-color: #2563eb; }",
    "conclusion": "Prefer low-specificity reusable selectors so components can evolve without specificity battles."
  },
  "css::Attribute & pseudo-class selectors": {
    "what": "Attribute selectors match element attributes; pseudo-classes match states such as hover, focus, checked or disabled.",
    "use": "Use them for state and semantic conditions without adding unnecessary classes.",
    "syntax": "input[type=\"email\"] {}\nbutton:hover {}\nbutton:focus-visible {}",
    "example": "button:disabled { opacity: .6; } input[required] { border-color: #2563eb; }",
    "conclusion": "State selectors keep styling close to the actual HTML state and reduce JavaScript-only styling hooks."
  },
  "css::Specificity calculation": {
    "what": "Specificity is a comparison weight for competing selectors. IDs outrank classes/attributes/pseudo-classes, which outrank element selectors; source order matters after comparable specificity.",
    "use": "Use the smallest selector that expresses the state, and avoid escalating specificity to solve every conflict.",
    "syntax": "ID > class/attribute/pseudo-class > element/pseudo-element",
    "example": ".card{color:#2563eb}.card.featured{color:#0f172a} #hero{color:#16a34a;}",
    "conclusion": "Debug specificity only after checking cascade origin/layers/importance; then prefer simpler selectors."
  },
  "css::Combinators & nesting strategy": {
    "what": "Combinators express relationships such as descendant, child, adjacent sibling and general sibling. CSS nesting can keep related rules local when used carefully.",
    "use": "Use relationships that reflect the component structure rather than brittle chains of element names.",
    "syntax": "A B {}\nA > B {}\nA + B {}\nA ~ B {}",
    "example": ".course-card > h2 { margin-top: 0; } .course-card + .course-card { margin-top: 1rem; }",
    "conclusion": "Keep nesting shallow; stable classes and clear component boundaries survive HTML changes better than deep selector chains."
  },
  "css::Color systems & gradients": {
    "what": "CSS colors can be expressed with named colors, hex, rgb/rgba, hsl/hsla and modern color functions. Gradients generate images from color stops.",
    "use": "Choose a small palette with sufficient contrast and use gradients as purposeful backgrounds rather than decoration everywhere.",
    "syntax": "color: #0f172a;\nbackground: linear-gradient(135deg, #dbeafe, #cffafe);",
    "example": ".hero{color:#0f172a;background:linear-gradient(135deg,#dbeafe,#cffafe);} ",
    "conclusion": "Color is part of readability: verify contrast and keep semantic states distinguishable."
  },
  "css::px, %, rem, em, vw & vh": {
    "what": "CSS units represent different reference sizes: px is a CSS pixel, % is relative to a containing/reference value, rem uses the root font size, em often uses the current element font size, and vw/vh use viewport dimensions.",
    "use": "Choose units based on what should scale: rem for type/spacing systems, percentages for fluid dimensions, and viewport units for bounded fluid effects.",
    "syntax": "font-size: 1rem; width: 100%; padding: 1.5rem; min-height: 100vh;",
    "example": "h1{font-size:clamp(2rem,5vw,4rem);} .container{width:min(100%,70rem);} ",
    "conclusion": "Relative units make layouts more adaptable, but they should be bounded when extremes would hurt usability."
  },
  "css::Font stacks & text hierarchy": {
    "what": "A font stack provides fallbacks if the preferred font is unavailable. Typography hierarchy uses size, weight, line-height and spacing to communicate structure.",
    "use": "Use a robust stack and a small consistent type scale for course content.",
    "syntax": "font-family: Inter, system-ui, sans-serif;\nline-height: 1.6;",
    "example": "body{font-family:Inter,system-ui,sans-serif;line-height:1.6;} h1{font-size:clamp(2rem,5vw,3.5rem);} ",
    "conclusion": "Typography should optimize reading and hierarchy before visual novelty."
  },
  "css::Readable type scales": {
    "what": "A type scale gives headings and supporting text predictable relationships; clamp() can make sizes fluid between minimum and maximum values.",
    "use": "Use bounded fluid sizing when content should adapt between screen sizes.",
    "syntax": "font-size: clamp(2rem, 5vw, 4rem);",
    "example": "h1{font-size:clamp(2rem,5vw,4rem);} .body{font-size:1rem;line-height:1.7;}",
    "conclusion": "A good type scale remains readable at both extremes and wraps naturally."
  },
  "css::Content, padding, border & margin": {
    "what": "The box model treats an element as content surrounded by padding, border and margin. Each affects the element’s size and surrounding space.",
    "use": "Use padding for internal breathing room, border for the edge, and margin for separation between boxes.",
    "syntax": "box { width + padding + border; margin outside }",
    "example": ".card{padding:1.25rem;border:1px solid #cbd5e1;margin:1rem 0;}",
    "conclusion": "Understand which layer you are changing before adding arbitrary spacing values."
  },
  "css::box-sizing": {
    "what": "box-sizing controls how declared width and height relate to padding and border. border-box includes padding and border inside the declared size.",
    "use": "Use border-box globally in most application UIs to make sizing more predictable.",
    "syntax": "*, *::before, *::after { box-sizing: border-box; }",
    "example": "*,*::before,*::after{box-sizing:border-box;} .card{width:320px;padding:20px;border:2px solid;}",
    "conclusion": "border-box prevents padding and borders from unexpectedly expanding fixed dimensions."
  },
  "css::Margin collapse": {
    "what": "Vertical margins between normal-flow block boxes can collapse into a single margin rather than adding together. Padding, borders, flex/grid contexts and other boundaries can prevent collapse.",
    "use": "Know it when vertical spacing seems smaller than two margin values suggest.",
    "syntax": "h1 { margin-bottom: 1rem; }\np { margin-top: 1rem; }",
    "example": "section{padding:1px;} /* creates a boundary that prevents some margin collapse */",
    "conclusion": "Do not “fix” margin collapse by adding random margins; understand the formatting context first."
  },
  "css::Cards, borders & shadows": {
    "what": "Card styling combines box-model properties, borders, radii and shadows to create a clear visual surface.",
    "use": "Use it for course cards, lesson panels and dashboard modules while keeping contrast and focus states visible.",
    "syntax": "border: 1px solid ...; border-radius: ...; box-shadow: ...;",
    "example": ".card{padding:1.25rem;border:1px solid #cbd5e1;border-radius:14px;box-shadow:0 8px 24px rgba(15,23,42,.08);} ",
    "conclusion": "Visual hierarchy should support content; avoid shadows so strong that they compete with the page."
  },
  "css::block, inline & inline-block": {
    "what": "display controls how an element participates in layout. Block elements occupy a block flow, inline elements participate in text flow, and inline-block combines inline placement with box dimensions.",
    "use": "Use display to match layout needs after choosing semantic HTML.",
    "syntax": "display: block;\ndisplay: inline;\ndisplay: inline-block;",
    "example": ".badge{display:inline-block;padding:.35rem .6rem;border-radius:999px;}",
    "conclusion": "Use Flexbox/Grid for complex layout rather than forcing inline-block hacks."
  },
  "css::position: relative/absolute": {
    "what": "relative keeps an element in normal flow while establishing a positioning context; absolute removes the positioned element from normal flow and positions it relative to the nearest positioned ancestor.",
    "use": "Use it for overlays such as badges or icons that truly need to sit at a specific edge.",
    "syntax": ".card{position:relative;} .badge{position:absolute;top:.75rem;right:.75rem;}",
    "example": ".course-card{position:relative;} .badge{position:absolute;top:8px;right:8px;}",
    "conclusion": "Absolute positioning is for layered relationships, not ordinary page layout."
  },
  "css::fixed & sticky UI": {
    "what": "fixed positioning anchors an element to the viewport; sticky behaves like normal flow until a scroll threshold is reached within its scroll context.",
    "use": "Use fixed for persistent viewport controls and sticky for contextual headers/sidebars.",
    "syntax": "position: fixed; inset: auto 1rem 1rem auto;\nposition: sticky; top: 0;",
    "example": ".toc{position:sticky;top:1rem;} .help{position:fixed;right:1rem;bottom:1rem;}",
    "conclusion": "Check stacking, scroll containers and available space when sticky/fixed elements behave unexpectedly."
  },
  "css::z-index & stacking contexts": {
    "what": "z-index orders positioned/flex/grid items within stacking contexts. New stacking contexts can be created by properties such as transform, opacity and isolation.",
    "use": "Use it to control intentional overlap such as menus, modals and badges without assigning arbitrary huge values everywhere.",
    "syntax": "position: relative; z-index: 10;",
    "example": ".modal{position:fixed;inset:0;z-index:100;}",
    "conclusion": "If z-index “does nothing,” inspect stacking contexts rather than simply increasing the number."
  },
  "css::Flex container fundamentals": {
    "what": "A flex container lays out direct children along a main axis and provides alignment and distribution controls.",
    "use": "Use Flexbox for one-dimensional rows or columns such as toolbars, navs and card actions.",
    "syntax": "display:flex;\nflex-direction:row;\ngap:1rem;",
    "example": ".course-actions{display:flex;align-items:center;gap:1rem;}",
    "conclusion": "Start by deciding the main axis, then use alignment and gap instead of manual margins."
  },
  "css::Main/cross axis": {
    "what": "The main axis follows flex-direction; the cross axis is perpendicular. justify-content works on the main axis and align-items on the cross axis.",
    "use": "Use this model to predict why alignment changes when flex-direction changes.",
    "syntax": "flex-direction: row;\njustify-content: space-between;\nalign-items: center;",
    "example": ".toolbar{display:flex;flex-direction:row;justify-content:space-between;align-items:center;}",
    "conclusion": "Never memorize justify vs align in isolation; identify the current main axis first."
  },
  "css::Gap, alignment & wrapping": {
    "what": "gap creates consistent spacing between flex/grid items; alignment controls positioning; flex-wrap lets items move to additional lines.",
    "use": "Use these together for responsive rows of actions or cards.",
    "syntax": "display:flex; gap:1rem; align-items:center; flex-wrap:wrap;",
    "example": ".actions{display:flex;gap:.75rem;align-items:center;flex-wrap:wrap;}",
    "conclusion": "gap expresses relationships directly and avoids margin bookkeeping between siblings."
  },
  "css::Navigation and card layouts": {
    "what": "Flexbox can distribute navigation links and card actions while allowing content to wrap naturally.",
    "use": "Use it for headers, toolbars, course-card footers and compact navigation.",
    "syntax": "nav{display:flex;gap:1rem;align-items:center;}",
    "example": ".course-nav{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;}",
    "conclusion": "Flexbox is strongest when the layout is primarily one-dimensional and content-driven."
  },
  "css::Grid tracks & gaps": {
    "what": "Grid creates explicit or implicit rows and columns called tracks. gap controls the space between tracks.",
    "use": "Use Grid when both rows and columns are part of the layout model.",
    "syntax": "display:grid;\ngrid-template-columns:repeat(3,1fr);\ngap:1rem;",
    "example": ".course-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;}",
    "conclusion": "Think of Grid as a two-dimensional layout system rather than a more complicated Flexbox."
  },
  "css::grid-template-columns": {
    "what": "grid-template-columns defines the column tracks and their sizes. fr distributes available space after fixed constraints.",
    "use": "Use it to create responsive card grids and controlled dashboard columns.",
    "syntax": "grid-template-columns: repeat(3, minmax(0, 1fr));",
    "example": ".grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem;}",
    "conclusion": "minmax(0,1fr) is useful for preventing long content from forcing tracks wider than expected."
  },
  "css::Areas and auto placement": {
    "what": "Grid areas assign named regions; auto-placement positions items into available cells when explicit placement is not provided.",
    "use": "Use named areas when the page has stable regions such as header/sidebar/main/footer.",
    "syntax": "grid-template-areas:\"header header\" \"sidebar main\";",
    "example": ".layout{display:grid;grid-template-areas:\"header header\" \"sidebar main\";grid-template-columns:240px 1fr;}.header{grid-area:header;}",
    "conclusion": "Named areas can make complex layout intent readable when the structure is stable."
  },
  "css::Dashboard and gallery layouts": {
    "what": "Dashboards and galleries often need two-dimensional grids with cards of varying content lengths and responsive track counts.",
    "use": "Use Grid plus minmax, auto-fit/auto-fill or explicit breakpoints according to content needs.",
    "syntax": "grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));",
    "example": ".gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem;}",
    "conclusion": "Let the content determine how many tracks fit rather than hard-coding device-specific layouts."
  },
  "css::Mobile-first CSS": {
    "what": "Mobile-first styling defines the simplest usable layout as the base and adds enhancements at wider widths.",
    "use": "Use it to reduce assumptions and ensure small screens work before adding desktop complexity.",
    "syntax": ".grid{display:grid;grid-template-columns:1fr;}\n@media (min-width:768px){...}",
    "example": ".course-grid{display:grid;grid-template-columns:1fr;}@media (min-width:768px){.course-grid{grid-template-columns:repeat(3,1fr);}}",
    "conclusion": "Base rules should be complete enough to work on narrow screens; breakpoints should enhance, not rescue."
  },
  "css::Media queries": {
    "what": "Media queries apply CSS conditionally based on environment features such as viewport width, motion preference or color scheme.",
    "use": "Use breakpoints where the content layout needs to change, not because a device has a famous screen size.",
    "syntax": "@media (min-width: 768px) { ... }",
    "example": "@media (max-width:700px){.course-grid{grid-template-columns:1fr;}}",
    "conclusion": "Choose breakpoints from content pressure and test intermediate widths."
  },
  "css::Fluid sizing with clamp()": {
    "what": "clamp(min, preferred, max) bounds a fluid value between minimum and maximum limits.",
    "use": "Use it for typography, spacing or dimensions that should scale smoothly without becoming extreme.",
    "syntax": "font-size: clamp(2rem, 5vw, 4rem);",
    "example": "h1{font-size:clamp(2rem,5vw,4rem);} .hero{padding-inline:clamp(1rem,4vw,3rem);}",
    "conclusion": "The min and max protect usability; the middle value provides fluid growth."
  },
  "css::Responsive navigation & cards": {
    "what": "Responsive navigation and cards need flexible wrapping, readable hit targets and layout changes driven by available space.",
    "use": "Use Flexbox/Grid plus a small number of content-driven breakpoints.",
    "syntax": ".nav{display:flex;flex-wrap:wrap;}\n@media (...) { ... }",
    "example": ".nav{display:flex;gap:.75rem;flex-wrap:wrap}.card{width:min(100%,28rem);} ",
    "conclusion": "Responsive design is more than shrinking: preserve hierarchy, touch targets and readable content."
  },
  "css::Transitions": {
    "what": "A transition interpolates property changes over time when a state changes. It is commonly used for hover, focus and expanded states.",
    "use": "Use short transitions for feedback; avoid animating properties that cause expensive layout work when transform/opacity can communicate the same effect.",
    "syntax": "transition: transform .2s ease, box-shadow .2s ease;",
    "example": ".button{transition:transform .2s ease,box-shadow .2s ease}.button:hover{transform:translateY(-2px);} ",
    "conclusion": "Motion should communicate state and remain quick enough that it never delays the task."
  },
  "css::Transforms": {
    "what": "transform changes an element’s visual position, scale, rotation or skew without changing normal document flow.",
    "use": "Use it for subtle interaction feedback and composited motion.",
    "syntax": "transform: translateY(-2px);\ntransform: scale(1.02);",
    "example": ".card:hover{transform:translateY(-3px);} ",
    "conclusion": "Transform is ideal for small visual movement because it avoids reflow in the surrounding layout."
  },
  "css::Keyframes": {
    "what": "@keyframes defines named animation stages that can animate properties over time.",
    "use": "Use it for repeated or multi-step motion such as loaders or attention cues, and keep it purposeful.",
    "syntax": "@keyframes spin { from { transform: rotate(0); } to { transform: rotate(360deg); } }",
    "example": ".loader{animation:spin 1s linear infinite;}@keyframes spin{to{transform:rotate(360deg);}}",
    "conclusion": "Animations need a clear purpose and an accessible reduced-motion strategy."
  },
  "css::Reduced-motion friendly animation": {
    "what": "prefers-reduced-motion lets users indicate that non-essential motion should be minimized.",
    "use": "Respect it for animations and transitions that are not necessary to understand or operate the interface.",
    "syntax": "@media (prefers-reduced-motion: reduce) { * { animation-duration: .01ms; transition-duration: .01ms; } }",
    "example": "@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;}}",
    "conclusion": "Accessibility includes respecting motion preferences without removing essential state information."
  },
  "css::CSS custom properties": {
    "what": "Custom properties are reusable CSS variables whose values participate in the cascade and can be read with var().",
    "use": "Use them for themes, design tokens and repeated values such as colors, spacing and radii.",
    "syntax": "--brand: #2563eb;\ncolor: var(--brand);",
    "example": ":root{--brand:#2563eb;--space-md:1rem}.card{padding:var(--space-md);border-color:var(--brand);} ",
    "conclusion": "Tokens make global visual changes safer and keep components consistent."
  },
  "css::Reusable buttons & cards": {
    "what": "Reusable component styles define shared structure and state rules once, then apply them through stable classes.",
    "use": "Use them to make repeated UI consistent while allowing modifier/state classes for variations.",
    "syntax": ".btn{...}.btn-primary{...}.card{...}",
    "example": "<button class=\"btn btn-primary\">Start</button><article class=\"card\">...</article>",
    "conclusion": "Reuse the base component, then add only the variation that genuinely differs."
  },
  "css::Spacing and radius tokens": {
    "what": "Spacing and radius tokens turn arbitrary values into a small design vocabulary that can be reused across components.",
    "use": "Use tokens to keep rhythm and corner treatment consistent as the interface grows.",
    "syntax": "--space-sm:.5rem; --space-md:1rem; --radius-md:12px;",
    "example": ".card{padding:var(--space-md);border-radius:var(--radius-md);gap:var(--space-sm);} ",
    "conclusion": "A small token system is easier to reason about than dozens of unrelated magic numbers."
  },
  "css::Component states": {
    "what": "Component states represent conditions such as hover, focus-visible, disabled, active or error.",
    "use": "Style states so users can understand interaction and accessibility without relying on color alone.",
    "syntax": ".btn:hover{} .btn:focus-visible{} .btn:disabled{}",
    "example": ".btn:focus-visible{outline:3px solid #93c5fd;outline-offset:2px}.btn:disabled{opacity:.55;}",
    "conclusion": "A component is not complete until its important states are designed and tested."
  },
  "css::Pseudo-elements": {
    "what": "::before and ::after create generated boxes associated with an element. They are useful for decoration or small visual markers, not for essential content.",
    "use": "Use them for icons, separators, badges and decorative accents when the content remains understandable without them.",
    "syntax": ".card::before{content:\"\";position:absolute;...}",
    "example": ".card{position:relative}.card::before{content:\"\";position:absolute;left:0;top:0;width:4px;height:100%;background:#2563eb;}",
    "conclusion": "Generated content should not carry essential information that users must access."
  },
  "css::CSS functions": {
    "what": "CSS functions such as calc(), min(), max(), clamp(), var() and color functions let values depend on other values or adapt to constraints.",
    "use": "Use functions to express relationships and bounded responsiveness instead of duplicating breakpoint-specific numbers.",
    "syntax": "width: min(100%, 70rem);\npadding: clamp(1rem, 4vw, 3rem);",
    "example": "h1{font-size:clamp(2rem,5vw,4rem)} .page{width:min(100% - 2rem,70rem);margin:auto;}",
    "conclusion": "Functions turn CSS from a list of constants into a small constraint system."
  },
  "css::Container queries": {
    "what": "Container queries style a component based on the size of its containing element rather than the viewport.",
    "use": "Use them for reusable components that may appear in different layouts or sidebar widths.",
    "syntax": ".card-shell{container-type:inline-size;}\n@container (min-width: 400px){...}",
    "example": ".card-shell{container-type:inline-size}.course-card{display:block}@container (min-width:400px){.course-card{display:grid;grid-template-columns:140px 1fr;}}",
    "conclusion": "Container queries make components adapt to where they are placed, improving reuse."
  },
  "css::Modern selectors & architecture": {
    "what": "Modern selectors such as :is(), :where(), :has() and nesting can express relationships while reducing repetitive selector code. Architecture defines how component styles are organized.",
    "use": "Use them when they make intent clearer and keep specificity manageable.",
    "syntax": "nav :is(a, button) {}\n.card:has(img) {}",
    "example": ".course-card:has(.badge){padding-top:2rem} nav :is(a,button){font-weight:700;}",
    "conclusion": "Modern syntax is valuable when it simplifies a clear architecture; avoid clever selectors that hide structure."
  },
  "css::Portfolio hero": {
    "what": "A portfolio hero establishes hierarchy: identity, value proposition, primary action and supporting visual content.",
    "use": "Use Grid/Flexbox, responsive type and constrained width to build a strong first section.",
    "syntax": ".hero{display:grid;grid-template-columns:1.2fr 1fr;gap:2rem;}",
    "example": "<section class=\"hero\"><div><h1>Frontend Developer</h1><p>Build accessible interfaces.</p><a class=\"btn\" href=\"#projects\">View projects</a></div></section>",
    "conclusion": "A hero succeeds when the main message and next action remain clear at every width."
  },
  "css::Responsive course card grid": {
    "what": "A course grid presents repeated cards while adapting the number of columns to available space.",
    "use": "Use Grid with minmax/auto-fit or content-driven breakpoints.",
    "syntax": ".grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;}",
    "example": ".course-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;}",
    "conclusion": "Let the grid adapt naturally while keeping each card readable."
  },
  "css::Pricing section": {
    "what": "A pricing section compares plans using repeated visual structure, clear hierarchy and accessible actions.",
    "use": "Use Grid for plan columns, tokens for consistency, and explicit states for the recommended plan.",
    "syntax": ".pricing{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem;}",
    "example": ".pricing{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem}.plan{padding:1.5rem;border-radius:16px;}",
    "conclusion": "Good pricing UI makes differences scannable and keeps the action path obvious without relying on decoration."
  },
  "css::Complete NextGen landing page": {
    "what": "A complete landing page combines layout, typography, responsive rules, component states, spacing tokens and visual hierarchy into one coherent system.",
    "use": "Use it to integrate CSS concepts rather than introducing new tricks at the final stage.",
    "syntax": "tokens → layout → typography → components → responsive states",
    "example": "<main class=\"page\"><section class=\"hero\">...</section><section class=\"course-grid\">...</section></main>",
    "conclusion": "A production-style page is a system: consistency and responsive behaviour matter as much as individual rules."
  },
  "javascript::Runtime & execution": {
    "what": "JavaScript runs statements and expressions in an execution environment such as the browser. The engine evaluates code, creates values and coordinates asynchronous work with the host environment.",
    "use": "Use this mental model to understand scope, call stacks, events and why console output appears in a particular order.",
    "syntax": "const value = 42;\nconsole.log(value);",
    "example": "const lesson = \"HTML\"; console.log(\"Loaded:\", lesson);",
    "conclusion": "Separate JavaScript execution from browser features such as the DOM, timers and fetch; the host provides those APIs."
  },
  "javascript::Variables with let and const": {
    "what": "let and const create block-scoped bindings. const prevents reassignment of the binding; it does not make referenced objects immutable.",
    "use": "Use const by default and let when the binding must be reassigned.",
    "syntax": "const title = \"HTML\";\nlet progress = 0;\nprogress = 20;",
    "example": "const course = \"HTML\"; let progress = 40; progress += 10;",
    "conclusion": "Choosing const/let communicates whether a binding is intended to change."
  },
  "javascript::Primitive values": {
    "what": "JavaScript primitives include string, number, bigint, boolean, undefined, symbol and null. They represent individual values rather than mutable object structures.",
    "use": "Use them for simple state, flags, identifiers and calculations; know their types before performing operations.",
    "syntax": "const title = \"HTML\";\nconst progress = 72;\nconst done = false;",
    "example": "const score=92; const name=\"Aisha\"; const completed=true;",
    "conclusion": "Know the value you hold before choosing an operator or API; type mistakes often come from wrong assumptions."
  },
  "javascript::Expressions & statements": {
    "what": "An expression produces a value; a statement performs an action or controls execution. Expressions can appear inside larger expressions.",
    "use": "Use the distinction to reason about assignment, return values, conditions and operator precedence.",
    "syntax": "const next = completed + 1;\nif (next > total) { ... }",
    "example": "const nextLesson = completedLessons + 1;",
    "conclusion": "Thinking in values helps you predict what each part of a line contributes to the program."
  },
  "javascript::Strings, numbers & booleans": {
    "what": "Strings represent text, numbers represent numeric values, and booleans represent true/false state. Operators behave differently depending on the types involved.",
    "use": "Use them for labels, calculations and state flags, and validate/convert input at boundaries.",
    "syntax": "const name=\"Aisha\"; const score=85; const passed=score>=50;",
    "example": "const progress=72; console.log(`Progress: ${progress}%`);",
    "conclusion": "Type-aware code avoids surprises such as string concatenation where numeric addition was intended."
  },
  "javascript::null & undefined": {
    "what": "undefined usually means a value has not been assigned or a property is absent; null is an intentional “no value” marker. Both are nullish.",
    "use": "Use null when your data model explicitly represents absence and handle both values safely at boundaries.",
    "syntax": "let result;\nconst profile = null;\nresult ?? \"Guest\"",
    "example": "const savedName = undefined; const displayName = savedName ?? \"Guest\";",
    "conclusion": "Do not treat null and undefined as identical in every context; understand what the API or data model intends."
  },
  "javascript::Type conversion": {
    "what": "JavaScript can convert values explicitly with Number, String, Boolean and parsing functions; operators can also coerce values implicitly.",
    "use": "Convert at input boundaries so calculations and comparisons operate on the intended types.",
    "syntax": "const score = Number(\"85\");\nconst label = String(72);",
    "example": "const raw=\"85\"; const score=Number(raw); console.log(score+5);",
    "conclusion": "Explicit conversion makes intent visible and prevents subtle coercion bugs."
  },
  "javascript::Template literals": {
    "what": "Template literals use backticks and ${...} interpolation to build dynamic strings and can span multiple lines.",
    "use": "Use them for UI messages, logs and generated text that combines stable labels with values.",
    "syntax": "`Hello ${name}`",
    "example": "const completed=7,total=10; console.log(`You completed ${completed} of ${total} lessons.`);",
    "conclusion": "Template literals keep dynamic messages readable; compute complex values before interpolation when needed."
  },
  "javascript::Arithmetic & comparison": {
    "what": "Arithmetic operators calculate values; comparison operators produce booleans. Strict equality === compares without numeric/string coercion.",
    "use": "Use arithmetic for calculations and explicit comparisons for business rules.",
    "syntax": "score + 5\nprogress >= 50\nstatus === \"active\"",
    "example": "const next = progress + 1; const eligible = progress >= 80;",
    "conclusion": "Use strict comparisons and test boundary values whenever a rule depends on a threshold."
  },
  "javascript::Logical operators": {
    "what": "&&, || and ! combine or invert boolean logic; && and || also return operand values and are used for short-circuiting.",
    "use": "Use them for guards, fallback values and compound conditions, while knowing the difference between || and ?? for defaults.",
    "syntax": "isLoggedIn && showDashboard();\nvalue ?? fallback",
    "example": "const canStart = enrolled && !locked;",
    "conclusion": "Read logical expressions as a rule in plain language before writing them."
  },
  "javascript::if / else": {
    "what": "if/else chooses an execution path based on a condition. Conditions should represent clear, testable business rules.",
    "use": "Use it for ranges, validation and binary/multi-branch decisions.",
    "syntax": "if (score >= 50) { ... } else { ... }",
    "example": "if(score>=50){status=\"Pass\";}else{status=\"Needs Practice\";}",
    "conclusion": "Check invalid and boundary values before the normal cases so the rule is complete."
  },
  "javascript::switch and guard clauses": {
    "what": "switch is useful for discrete values; guard clauses return or exit early when required conditions are not met, reducing nesting.",
    "use": "Use switch for named states and guards for invalid input or early exits.",
    "syntax": "switch(status){case \"active\": ...; break; default: ...}",
    "example": "function label(status){if(!status)return \"Unknown\";switch(status){case \"active\":return \"Learning\";case \"completed\":return \"Done\";default:return \"Locked\";}}",
    "conclusion": "Good control flow makes exceptional cases obvious and keeps the main path readable."
  },
  "javascript::Function declarations": {
    "what": "A function declaration defines a named reusable block of behaviour and is hoisted within its scope.",
    "use": "Use declarations for reusable named operations whose purpose can be described clearly.",
    "syntax": "function add(a, b) { return a + b; }",
    "example": "function getProgressLabel(progress){return `${progress}% complete`;}",
    "conclusion": "A good function has a small responsibility and a clear contract."
  },
  "javascript::Parameters & return values": {
    "what": "Parameters are inputs to a function; return sends a value back to the caller. A function can accept multiple inputs and return one value.",
    "use": "Use parameters to avoid hidden global dependencies and return results that callers can compose.",
    "syntax": "function add(a,b){ return a+b; }",
    "example": "function remaining(total,completed){return Math.max(0,total-completed);}",
    "conclusion": "Define what goes in and what comes out before implementing the function body."
  },
  "javascript::Arrow functions": {
    "what": "Arrow functions provide concise function syntax and lexical this behaviour. They are common in callbacks such as map/filter.",
    "use": "Use them for short callbacks or functions where lexical this is appropriate.",
    "syntax": "const add = (a,b) => a + b;",
    "example": "const labels = courses.map(course => `${course} course`);",
    "conclusion": "Do not choose arrow syntax merely because it is shorter; understand return syntax and this semantics."
  },
  "javascript::Scope & closures": {
    "what": "Scope determines where bindings are accessible. A closure occurs when a function retains access to variables from its lexical environment after the outer function has returned.",
    "use": "Use scope to keep state private and closures to create controlled reusable behaviour.",
    "syntax": "function counter(){let n=0;return ()=>++n;}",
    "example": "const nextLesson = (()=>{let n=0; return ()=>++n;})(); console.log(nextLesson());",
    "conclusion": "Closures are powerful because they preserve state without exposing the variable directly."
  },
  "javascript::Array methods": {
    "what": "Array methods such as map, filter, find, some, every and reduce express common collection operations.",
    "use": "Choose the method from the desired result instead of defaulting to a manual loop.",
    "syntax": "items.map(fn)\nitems.filter(fn)\nitems.find(fn)",
    "example": "const active=courses.filter(c=>c.active).map(c=>c.title);",
    "conclusion": "Declarative array methods make data transformations easier to read and test when callbacks stay focused."
  },
  "javascript::Objects & property access": {
    "what": "Objects group named properties. Dot notation accesses known identifiers; bracket notation accesses dynamic keys or keys that are not valid identifiers.",
    "use": "Use objects to model records such as courses, users and lesson progress.",
    "syntax": "course.title\ncourse[\"progress\"]",
    "example": "const course={title:\"HTML\",progress:72}; console.log(course.title);",
    "conclusion": "A stable object shape makes application data easier to reason about and validate."
  },
  "javascript::Destructuring": {
    "what": "Destructuring extracts array positions or object properties into local bindings. Object destructuring matches property names unless aliases/defaults are provided.",
    "use": "Use it to make data dependencies explicit when functions or UI code consume objects.",
    "syntax": "const { title, progress } = course;\nconst [first] = courses;",
    "example": "const {title,progress}=course; console.log(`${title}: ${progress}%`);",
    "conclusion": "Destructure only what you need and use defaults/guards deliberately for optional data."
  },
  "javascript::Spread and rest": {
    "what": "Spread expands iterable/object values; rest collects remaining values. Object spread is a shallow copy/merge mechanism.",
    "use": "Use spread for immutable-style updates and rest for flexible parameter lists.",
    "syntax": "const updated={...course,progress:80};\nfunction sum(...values){}",
    "example": "const updated={...course,progress:80}; console.log(updated.progress,course.progress);",
    "conclusion": "Spread does not deep-clone nested objects; know where references remain shared."
  },
  "javascript::let, const & modules": {
    "what": "Modern JavaScript uses block-scoped let/const and ES modules with import/export to create explicit code boundaries.",
    "use": "Use modules to separate data, UI logic and utilities and keep dependencies visible.",
    "syntax": "export const courses=[];\nimport { courses } from \"./data.js\";",
    "example": "// data.js\nexport const courses=[\"HTML\",\"CSS\"];\n// app.js\nimport {courses} from \"./data.js\";",
    "conclusion": "Modules reduce global coupling and make project structure easier to maintain."
  },
  "javascript::Optional chaining": {
    "what": "Optional chaining ?. safely stops a property, element or call chain when the value to its left is nullish, returning undefined for that chain.",
    "use": "Use it at uncertain data boundaries such as optional API fields.",
    "syntax": "user?.profile?.name\napi.getUser?.()",
    "example": "const name=user?.profile?.name ?? \"Guest\";",
    "conclusion": "Use optional chaining to model genuinely optional data, not to hide programming errors that should be fixed."
  },
  "javascript::Nullish coalescing": {
    "what": "The ?? operator chooses the right-hand value only when the left-hand value is null or undefined. It preserves valid falsy values such as 0 and false.",
    "use": "Use it for defaults where “missing” is different from “false/zero/empty string.”",
    "syntax": "const progress = savedProgress ?? 0;",
    "example": "const progress=0; console.log(progress ?? 100); // 0",
    "conclusion": "Use ?? when the fallback condition is nullish, not merely falsy."
  },
  "javascript::Map, Set and modern syntax": {
    "what": "Map stores key-value pairs with flexible key types; Set stores unique values. Modern syntax also includes destructuring, spread and concise iteration patterns.",
    "use": "Use Set for uniqueness and Map when keys are not well represented by object property names.",
    "syntax": "const unique = new Set(tags);\nconst map = new Map();",
    "example": "const tags=[\"HTML\",\"CSS\",\"HTML\",\"JS\"]; const unique=[...new Set(tags)];",
    "conclusion": "Choose the collection type from the data relationship: object for records, Map for keyed collections, Set for uniqueness."
  },
  "javascript::Selecting elements": {
    "what": "The DOM selection APIs locate elements in the document. querySelector returns the first match; querySelectorAll returns a NodeList of matches.",
    "use": "Use stable selectors such as IDs, classes or data attributes to connect JavaScript to UI elements.",
    "syntax": "document.querySelector(\"#saveBtn\")\ndocument.querySelectorAll(\".course-card\")",
    "example": "const button=document.querySelector(\"#saveBtn\"); if(button) button.textContent=\"Saved\";",
    "conclusion": "Always handle the possibility that a selector finds nothing, especially when scripts load on multiple pages."
  },
  "javascript::Changing text & classes": {
    "what": "DOM properties such as textContent change visible text; classList manages CSS classes without rebuilding markup.",
    "use": "Use them for state changes such as completed lessons, selected tabs and feedback messages.",
    "syntax": "element.textContent = \"Done\";\nelement.classList.add(\"completed\");",
    "example": "status.textContent=\"Completed\"; card.classList.add(\"completed\");",
    "conclusion": "Prefer the smallest DOM update that represents the state change."
  },
  "javascript::Creating elements": {
    "what": "createElement creates a new DOM node; append/appendChild inserts it into the document.",
    "use": "Use it when UI items are generated from data or when the DOM must grow dynamically.",
    "syntax": "const li=document.createElement(\"li\");\nli.textContent=\"HTML\";\nul.append(li);",
    "example": "const li=document.createElement(\"li\"); li.textContent=\"JavaScript\"; document.querySelector(\"ul\").append(li);",
    "conclusion": "Creating nodes from data avoids duplicating markup and keeps dynamic content structured."
  },
  "javascript::Building UI from data": {
    "what": "Data-driven rendering treats the data array/state as the source of truth and derives DOM output from it.",
    "use": "Use it for course lists, progress cards, search results and any repeated UI.",
    "syntax": "courses.map(course => renderCourse(course))",
    "example": "const courses=[{title:\"HTML\",progress:80},{title:\"CSS\",progress:40}]; courses.forEach(renderCourse);",
    "conclusion": "When data changes, rerender or update from the state model instead of manually editing every duplicated element."
  },
  "javascript::Event listeners": {
    "what": "addEventListener registers a function to run when an event occurs. The handler receives an Event object.",
    "use": "Use it to connect user actions such as clicks, input and submit to application behaviour.",
    "syntax": "element.addEventListener(\"click\", handler);",
    "example": "document.querySelector(\"#save\").addEventListener(\"click\",()=>console.log(\"Saved\"));",
    "conclusion": "Keep handlers small and delegate complex work to functions with clear responsibilities."
  },
  "javascript::Event objects": {
    "what": "The Event object contains information about what happened, including target/currentTarget and methods such as preventDefault.",
    "use": "Use it to read user input, distinguish event targets and control default browser actions when appropriate.",
    "syntax": "form.addEventListener(\"submit\", event => { event.preventDefault(); });",
    "example": "document.querySelector(\"#signup\").addEventListener(\"submit\",event=>{event.preventDefault();console.log(event.target);});",
    "conclusion": "Understand the event target and default action before changing event behaviour."
  },
  "javascript::Form validation": {
    "what": "Client-side validation checks user input before an action proceeds. Native constraints provide basic validation; JavaScript can add domain-specific rules.",
    "use": "Use it to give immediate feedback, but always validate untrusted data again on the server.",
    "syntax": "form.addEventListener(\"submit\", e => { if(!input.value.trim()) e.preventDefault(); });",
    "example": "form.addEventListener(\"submit\",e=>{if(!email.value.trim()){e.preventDefault();message.textContent=\"Email is required\";}});",
    "conclusion": "Validation is a user-experience layer and a correctness check, not a security boundary."
  },
  "javascript::Event delegation": {
    "what": "Event delegation attaches a listener to a common ancestor and uses bubbling plus event.target to handle events from current or future descendants.",
    "use": "Use it for dynamic lists where many similar child elements would otherwise need individual listeners.",
    "syntax": "list.addEventListener(\"click\", e => { if(e.target.matches(\"button\")) ... });",
    "example": "document.querySelector(\".course-list\").addEventListener(\"click\",e=>{const btn=e.target.closest(\"button[data-id]\");if(btn)console.log(btn.dataset.id);});",
    "conclusion": "Delegation can simplify dynamic UIs, but the ancestor should be chosen carefully and target matching should be precise."
  },
  "javascript::Call stack & event loop": {
    "what": "Synchronous JavaScript runs on the call stack. The event loop coordinates queued callbacks after the current stack is clear; timers do not interrupt running synchronous code.",
    "use": "Use this model to predict logs, understand responsiveness and debug async ordering.",
    "syntax": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "example": "console.log(\"A\");setTimeout(()=>console.log(\"B\"),0);console.log(\"C\"); // A C B",
    "conclusion": "A zero-delay timer means “run when the environment can schedule it,” not “run immediately.”"
  },
  "javascript::Promises": {
    "what": "A Promise represents the eventual result of asynchronous work and can be pending, fulfilled or rejected. then/catch/finally handle its lifecycle.",
    "use": "Use promises for network requests, async computations and composition of asynchronous operations.",
    "syntax": "Promise.resolve(value).then(...).catch(...);",
    "example": "Promise.resolve(\"HTML\").then(value=>console.log(value)).catch(console.error);",
    "conclusion": "Always consider both fulfillment and rejection when working with asynchronous operations."
  },
  "javascript::async / await": {
    "what": "async functions return promises; await pauses that async function’s continuation until a promise settles, without blocking the browser’s entire JavaScript thread.",
    "use": "Use it to write asynchronous workflows in a sequential style that is easier to read.",
    "syntax": "async function load(){ const data = await getData(); }",
    "example": "async function load(){try{const response=await fetch(\"/api/courses\");const data=await response.json();console.log(data);}catch(error){console.error(error);}}",
    "conclusion": "await improves readability, but errors still need deliberate handling and UI state still needs to represent waiting."
  },
  "javascript::Error handling with try/catch": {
    "what": "try/catch handles exceptions thrown during synchronous code or rejected promises awaited inside an async function.",
    "use": "Use it around operations that can reasonably fail and where the application can recover or show useful feedback.",
    "syntax": "try { risky(); } catch (error) { handle(error); }",
    "example": "try{const data=JSON.parse(input);}catch(error){console.error(\"Invalid JSON\",error);} ",
    "conclusion": "Do not catch everything blindly; handle errors where you can provide a useful recovery or message."
  },
  "javascript::HTTP basics": {
    "what": "HTTP defines request/response communication. Methods such as GET and POST communicate intent, while status codes describe outcomes.",
    "use": "Use this model to understand what fetch sends and what backend APIs return.",
    "syntax": "GET /api/courses\nPOST /api/courses",
    "example": "GET /api/courses → 200 OK",
    "conclusion": "Frontend code should distinguish transport success, HTTP status and valid application data."
  },
  "javascript::fetch()": {
    "what": "fetch() starts a network request and returns a Promise for a Response. HTTP errors such as 404 do not automatically reject the promise, so response.ok/status must be checked.",
    "use": "Use it to call APIs and then parse/validate the response.",
    "syntax": "const response = await fetch(url);\nif (!response.ok) throw new Error(...);",
    "example": "const response=await fetch(\"/api/courses\"); if(!response.ok) throw new Error(`HTTP ${response.status}`); const data=await response.json();",
    "conclusion": "A robust fetch flow is request → status check → parse → validate → render state."
  },
  "javascript::JSON data": {
    "what": "JSON is a text format for structured data. JSON.parse converts JSON text to JavaScript values; JSON.stringify converts values to JSON text.",
    "use": "Use it at data exchange and browser-storage boundaries.",
    "syntax": "JSON.parse(text)\nJSON.stringify(value)",
    "example": "const json=\"{\"title\":\"HTML\",\"progress\":72}\"; const course=JSON.parse(json); console.log(course.title);",
    "conclusion": "Treat JSON as a data format and validate the resulting shape before using deep properties."
  },
  "javascript::Loading, error & empty states": {
    "what": "Data-driven interfaces have multiple legitimate states: loading while work is pending, success with data, success with no data, and error.",
    "use": "Model these states explicitly so the UI never leaves users guessing what is happening.",
    "syntax": "state = \"loading\" | \"success\" | \"empty\" | \"error\";",
    "example": "let state=\"loading\"; if(state===\"loading\") render(\"Loading...\");",
    "conclusion": "A complete UI handles more than the happy path; state design is part of frontend architecture."
  },
  "javascript::Debugging workflow": {
    "what": "Debugging is a hypothesis-and-evidence process: reproduce the problem, isolate the layer, inspect values/errors, change one thing, and retest.",
    "use": "Use it for DOM, network, state and logic bugs instead of guessing or changing many lines at once.",
    "syntax": "console.log(value);\ndebugger;",
    "example": "console.log({progress,status}); debugger;",
    "conclusion": "A good debugger asks what the program actually did, then compares that evidence with the intended behaviour."
  },
  "javascript::Console and breakpoints": {
    "what": "Console methods expose values and messages; breakpoints pause execution so you can inspect call frames and variables.",
    "use": "Use them to inspect real runtime state at the point a bug occurs.",
    "syntax": "console.log(value);\ndebugger;",
    "example": "function calculate(progress){debugger;return progress+1;} console.log(calculate(72));",
    "conclusion": "Breakpoints are most useful when placed immediately before the incorrect state is produced or consumed."
  },
  "javascript::localStorage": {
    "what": "localStorage stores string key-value pairs that persist across browser sessions for the same origin.",
    "use": "Use it for small non-sensitive client preferences or progress prototypes; serialize structured data with JSON.",
    "syntax": "localStorage.setItem(\"progress\", JSON.stringify(data));\nJSON.parse(localStorage.getItem(\"progress\"));",
    "example": "localStorage.setItem(\"course\",\"HTML\"); const course=localStorage.getItem(\"course\"); console.log(course);",
    "conclusion": "Browser storage is client-controlled and is not a secure place for secrets."
  },
  "javascript::sessionStorage": {
    "what": "sessionStorage stores string key-value pairs scoped to a page session/tab. It is useful for temporary state that should not persist like long-term preferences.",
    "use": "Use it for short-lived quiz attempts, temporary filters or session-scoped UI state.",
    "syntax": "sessionStorage.setItem(\"attempt\",\"1\");\nsessionStorage.getItem(\"attempt\");",
    "example": "sessionStorage.setItem(\"quizAttempt\",\"1\"); console.log(sessionStorage.getItem(\"quizAttempt\"));",
    "conclusion": "Choose storage lifetime from the user experience: temporary tab state versus persistent preference."
  },
  "javascript::export & import": {
    "what": "export makes bindings available from a module; import consumes those exported bindings in another module.",
    "use": "Use them to create explicit dependencies between data, components and utilities.",
    "syntax": "export const courses=[];\nimport { courses } from \"./courses.js\";",
    "example": "// courses.js\nexport const courses=[\"HTML\",\"CSS\"];\n// app.js\nimport {courses} from \"./courses.js\";",
    "conclusion": "Explicit imports make it clear where a value comes from and reduce hidden global coupling."
  },
  "javascript::Module boundaries": {
    "what": "A module boundary groups related responsibilities and exposes only the API other parts need.",
    "use": "Use boundaries to separate UI, data, validation, API clients and utilities as a project grows.",
    "syntax": "export function renderCourse(){}\nimport { renderCourse } from \"./ui.js\";",
    "example": "// api.js exports loadCourses; // ui.js imports it and renders the result",
    "conclusion": "Good boundaries reduce the number of places a change can break unrelated features."
  },
  "javascript::Vite development workflow": {
    "what": "A Vite development server provides fast local feedback and builds a production bundle from the project source. Scripts in package.json define the workflow.",
    "use": "Use the dev server while building and the production build command before deployment.",
    "syntax": "npm run dev\nnpm run build",
    "example": "Edit src → run npm run dev → inspect browser → npm run build before release.",
    "conclusion": "Tooling is part of development workflow, but application code should not depend on local-only URLs or secrets."
  },
  "javascript::Production build basics": {
    "what": "A production build transforms source code into deployable optimized assets. The final environment must have correct routes, asset paths and public configuration.",
    "use": "Use it as a release check before hosting a frontend.",
    "syntax": "npm run build",
    "example": "npm run build → inspect dist/ → test deployed routes/assets",
    "conclusion": "Never ship private credentials in frontend bundles; public configuration and server-side secrets must be separated."
  },
  "javascript::Interactive portfolio": {
    "what": "An interactive portfolio combines content, state, DOM updates and user events into a cohesive feature.",
    "use": "Use it to practice integrating multiple JavaScript fundamentals in a user-facing project.",
    "syntax": "state → render → event → update",
    "example": "const state={theme:\"dark\"}; function render(){document.body.dataset.theme=state.theme;}",
    "conclusion": "Keep state changes predictable and render only what needs to change."
  },
  "javascript::Quiz application": {
    "what": "A quiz application models questions, selected answers, correctness, progress and feedback as state.",
    "use": "Use it to practice event handling, conditional rendering and persistent progress.",
    "syntax": "const state={current:0,answers:[],score:0};",
    "example": "function submitAnswer(index){state.answers[state.current]=index; render();}",
    "conclusion": "A good quiz separates question data from user state and gives immediate, understandable feedback."
  },
  "javascript::API-powered dashboard": {
    "what": "An API dashboard combines asynchronous data fetching, loading/error/empty states, data validation and UI rendering.",
    "use": "Use it to practice the full frontend data lifecycle.",
    "syntax": "request → loading → response → validate → render",
    "example": "async function load(){state.status=\"loading\";render();const r=await fetch(\"/api/progress\");...}",
    "conclusion": "Treat network data as untrusted input and model every visible state."
  },
  "javascript::Complete frontend capstone": {
    "what": "A capstone integrates structure, styling, state, events, asynchronous data and maintainable architecture into a complete feature.",
    "use": "Use it to demonstrate that you can transfer individual lessons into a new problem.",
    "syntax": "requirements → state/data → UI → events/API → validation → testing",
    "example": "const state={status:\"idle\",courses:[]}; function render(){/* UI from state */}",
    "conclusion": "Production thinking is about predictable behaviour, accessibility, error handling and maintainability—not just making the happy path work."
  }
};
