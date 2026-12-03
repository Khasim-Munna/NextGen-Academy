export const problemsData = [
  {
    id: "two-sum",
    title: "Two Sum",
    difficulty: "Easy",
    category: "Arrays & Hashing",
    tags: ["Array", "Hash Table", "Top Interview 150"],
    acceptance: "52.4%",
    solved: false,
    description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.`,
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]."
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
        explanation: "Because nums[1] + nums[2] == 6, we return [1, 2]."
      }
    ],
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "Only one valid answer exists."
    ],
    starterCode: {
      python: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        seen = {}
        for i, num in enumerate(nums):
            diff = target - num
            if diff in seen:
                return [seen[diff], i]
            seen[num] = i
        return []`,
      cpp: `#include <vector>
#include <unordered_map>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < nums.size(); ++i) {
            int complement = target - nums[i];
            if (seen.find(complement) != seen.end()) {
                return {seen[complement], i};
            }
            seen[nums[i]] = i;
        }
        return {};
    }
};`,
      java: `import java.util.HashMap;
import java.util.Map;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[] {};
    }
}`,
      javascript: `var twoSum = function(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const diff = target - nums[i];
        if (map.has(diff)) {
            return [map.get(diff), i];
        }
        map.set(nums[i], i);
    }
    return [];
};`
    },
    testCases: [
      { id: 1, input: "[2, 7, 11, 15], 9", expected: "[0, 1]" },
      { id: 2, input: "[3, 2, 4], 6", expected: "[1, 2]" }
    ]
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "Easy",
    category: "Stack",
    tags: ["Stack", "String", "Basics"],
    acceptance: "44.8%",
    solved: true,
    description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.`,
    examples: [
      { input: 's = "()"', output: "true" },
      { input: 's = "()[]{}"', output: "true" }
    ],
    constraints: ["1 <= s.length <= 10^4"],
    starterCode: {
      python: `class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        mapping = {')': '(', '}': '{', ']': '['}
        for char in s:
            if char in mapping:
                top = stack.pop() if stack else '#'
                if mapping[char] != top:
                    return False
            else:
                stack.append(char)
        return not stack`,
      cpp: `#include <string>
#include <stack>
using namespace std;

class Solution {
public:
    bool isValid(string s) {
        stack<char> st;
        for (char c : s) {
            if (c == '(' || c == '{' || c == '[') st.push(c);
            else {
                if (st.empty()) return false;
                char top = st.top();
                if ((c == ')' && top != '(') || (c == '}' && top != '{') || (c == ']' && top != '[')) return false;
                st.pop();
            }
        }
        return st.empty();
    }
};`,
      java: `import java.util.Stack;

class Solution {
    public boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        for (char c : s.toCharArray()) {
            if (c == '(') stack.push(')');
            else if (c == '{') stack.push('}');
            else if (c == '[') stack.push(']');
            else if (stack.isEmpty() || stack.pop() != c) return false;
        }
        return stack.isEmpty();
    }
}`,
      javascript: `var isValid = function(s) {
    const stack = [];
    const map = { ')': '(', '}': '{', ']': '[' };
    for (let char of s) {
        if (!map[char]) {
            stack.push(char);
        } else if (stack.pop() !== map[char]) {
            return false;
        }
    }
    return stack.length === 0;
};`
    },
    testCases: [
      { id: 1, input: '"()"', expected: "true" },
      { id: 2, input: '"()[]{}"', expected: "true" }
    ]
  },
  {
    id: "longest-substring-without-repeating",
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    category: "Sliding Window",
    tags: ["Hash Table", "String", "Sliding Window"],
    acceptance: "34.6%",
    solved: false,
    description: `Given a string \`s\`, find the length of the **longest substring** without repeating characters.`,
    examples: [
      { input: 's = "abcabcbb"', output: "3" },
      { input: 's = "bbbbb"', output: "1" }
    ],
    constraints: ["0 <= s.length <= 5 * 10^4"],
    starterCode: {
      python: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        seen = {}
        left = max_len = 0
        for right, char in enumerate(s):
            if char in seen and seen[char] >= left:
                left = seen[char] + 1
            seen[char] = right
            max_len = max(max_len, right - left + 1)
        return max_len`,
      cpp: `#include <string>
#include <unordered_map>
#include <algorithm>
using namespace std;

class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        unordered_map<char, int> seen;
        int left = 0, max_len = 0;
        for (int right = 0; right < s.length(); ++right) {
            if (seen.count(s[right]) && seen[s[right]] >= left) {
                left = seen[s[right]] + 1;
            }
            seen[s[right]] = right;
            max_len = max(max_len, right - left + 1);
        }
        return max_len;
    }
};`,
      java: `import java.util.HashMap;

class Solution {
    public int lengthOfLongestSubstring(String s) {
        HashMap<Character, Integer> seen = new HashMap<>();
        int left = 0, maxLen = 0;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            if (seen.containsKey(c) && seen.get(c) >= left) {
                left = seen.get(c) + 1;
            }
            seen.put(c, right);
            maxLen = Math.max(maxLen, right - left + 1);
        }
        return maxLen;
    }
}`,
      javascript: `var lengthOfLongestSubstring = function(s) {
    let seen = new Map();
    let left = 0;
    let maxLen = 0;
    for (let right = 0; right < s.length; right++) {
        let char = s[right];
        if (seen.has(char) && seen.get(char) >= left) {
            left = seen.get(char) + 1;
        }
        seen.set(char, right);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
};`
    },
    testCases: [
      { id: 1, input: '"abcabcbb"', expected: "3" },
      { id: 2, input: '"bbbbb"', expected: "1" }
    ]
  }
];

// NextGen Frontend / HTML practice bank
problemsData.push(
  {
    id: 'html-web-basics', title: 'Build a Basic HTML Page', difficulty: 'Easy', category: 'Frontend / HTML', tags: ['HTML5', 'Structure', 'Beginner'], acceptance: '—', solved: false,
    description: 'Create a valid HTML5 document containing a page title, one main heading and one paragraph introducing NextGen Academy.',
    examples: [{ input: 'No input', output: 'A valid HTML page', explanation: 'The browser should render the heading and paragraph without relying on CSS.' }],
    constraints: ['Use <!DOCTYPE html>', 'Include html, head and body', 'Include one h1 and one p'],
    starterCode: { html: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>NextGen Academy</title>\n</head>\n<body>\n  <!-- Write your solution here -->\n</body>\n</html>' },
    testCases: [{ id: 1, input: 'HTML structure', expected: 'Valid HTML5 page' }, { id: 2, input: 'Required elements', expected: 'DOCTYPE + html + head + body + h1 + p' }]
  },
  {
    id: 'html-first-page', title: 'Create Your First HTML Page', difficulty: 'Easy', category: 'Frontend / HTML', tags: ['HTML5', 'Tags', 'Beginner'], acceptance: '—', solved: false,
    description: 'Create a simple NextGen Academy welcome page using a heading, paragraph and a link to the Courses section.',
    examples: [{ input: 'No input', output: 'Welcome page with a working Courses link' }],
    constraints: ['Use semantic HTML elements where appropriate', 'The link must use href'],
    starterCode: { html: '<!DOCTYPE html>\n<html lang="en">\n<head><title>Welcome</title></head>\n<body>\n  <!-- Add heading, paragraph and Courses link -->\n</body>\n</html>' },
    testCases: [{ id: 1, input: 'Page content', expected: 'Heading + paragraph + Courses link' }]
  },
  {
    id: 'html-semantic-text', title: 'Write Semantic Text', difficulty: 'Easy', category: 'Frontend / HTML', tags: ['HTML5', 'Semantics'], acceptance: '—', solved: false,
    description: 'Create an article with a heading, paragraph, strong important text and emphasized text.',
    examples: [{ input: 'No input', output: 'Semantic article markup' }], constraints: ['Use h1 or h2 for the article heading', 'Use strong and em for meaning'],
    starterCode: { html: '<article>\n  <!-- Build the semantic article -->\n</article>' }, testCases: [{ id: 1, input: 'Semantic text', expected: 'article + heading + paragraph + strong + em' }]
  },
  {
    id: 'html-links', title: 'Build Navigation Links', difficulty: 'Easy', category: 'Frontend / HTML', tags: ['Links', 'Navigation'], acceptance: '—', solved: false,
    description: 'Build a navigation block with Home, Courses and Contact links.', examples: [{ input: 'No input', output: 'Three navigation links' }], constraints: ['Use nav', 'Use anchor elements with href'], starterCode: { html: '<nav>\n  <!-- Add Home, Courses and Contact -->\n</nav>' }, testCases: [{ id: 1, input: 'Navigation', expected: '3 working anchor elements' }]
  },
  {
    id: 'html-images', title: 'Add an Accessible Image', difficulty: 'Easy', category: 'Frontend / HTML', tags: ['Images', 'Accessibility'], acceptance: '—', solved: false,
    description: 'Add an image to a profile card with a meaningful alt attribute and a caption using figure.', examples: [{ input: 'profile.jpg', output: 'Image with accessible alternative text and caption' }], constraints: ['Use figure', 'Use img with alt', 'Use figcaption'], starterCode: { html: '<figure>\n  <!-- Add img and figcaption -->\n</figure>' }, testCases: [{ id: 1, input: 'Image structure', expected: 'figure + img alt + figcaption' }]
  },
  {
    id: 'html-table', title: 'Create a Course Progress Table', difficulty: 'Medium', category: 'Frontend / HTML', tags: ['Tables', 'Semantics'], acceptance: '—', solved: false,
    description: 'Create a course progress table with a caption, header row and at least two student rows.', examples: [{ input: 'HTML 80%, CSS 45%', output: 'Accessible course table' }], constraints: ['Use caption', 'Use th for headers', 'Use thead and tbody'], starterCode: { html: '<table>\n  <!-- Build the table -->\n</table>' }, testCases: [{ id: 1, input: 'Course progress', expected: 'caption + thead + tbody + th + td' }]
  },
  {
    id: 'html-form', title: 'Build a Student Registration Form', difficulty: 'Medium', category: 'Frontend / HTML', tags: ['Forms', 'Inputs'], acceptance: '—', solved: false,
    description: 'Create a student registration form with name, email, course selection, message and submit button.', examples: [{ input: 'Student data', output: 'Structured registration form' }], constraints: ['Every input needs a label', 'Use name attributes', 'Use a submit button'], starterCode: { html: '<form>\n  <!-- Build the registration form -->\n</form>' }, testCases: [{ id: 1, input: 'Registration', expected: 'labelled form controls + submit' }]
  },
  {
    id: 'html-form-validation', title: 'Add Native Form Validation', difficulty: 'Medium', category: 'Frontend / HTML', tags: ['Forms', 'Validation'], acceptance: '—', solved: false,
    description: 'Improve a registration form by adding required, email and length constraints.', examples: [{ input: 'Invalid empty form', output: 'Browser validation prevents submission' }], constraints: ['Use required', 'Use email input type', 'Use minlength or maxlength'], starterCode: { html: '<form>\n  <label for="email">Email</label>\n  <input id="email" name="email" type="email">\n  <button type="submit">Register</button>\n</form>' }, testCases: [{ id: 1, input: 'Validation', expected: 'Native validation attributes present' }]
  },
  {
    id: 'html-semantic-page', title: 'Build a Semantic Landing Page', difficulty: 'Medium', category: 'Frontend / HTML', tags: ['Semantic HTML', 'Layout'], acceptance: '—', solved: false,
    description: 'Build a landing page using header, nav, main, section, article and footer.', examples: [{ input: 'No input', output: 'Semantic educational landing page' }], constraints: ['Use semantic regions', 'Add headings inside content sections'], starterCode: { html: '<!-- Build the complete semantic page -->' }, testCases: [{ id: 1, input: 'Page regions', expected: 'header + nav + main + section/article + footer' }]
  },
  {
    id: 'html-final-project', title: 'HTML Final Challenge: NextGen Course Page', difficulty: 'Hard', category: 'Frontend / HTML', tags: ['HTML5', 'Project', 'Accessibility', 'SEO'], acceptance: '—', solved: false,
    description: 'Build a complete NextGen Academy course page with metadata, navigation, course sections, learning outcomes, table, enrollment form and footer.', examples: [{ input: 'No input', output: 'Complete accessible course page' }], constraints: ['Use semantic HTML', 'Include title and meta description', 'Include an accessible form', 'Include at least one table and list'], starterCode: { html: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>NextGen Course</title>\n</head>\n<body>\n  <!-- Build your final project -->\n</body>\n</html>' }, testCases: [{ id: 1, input: 'Final project', expected: 'Semantic, accessible and structured course page' }]
  }
);
