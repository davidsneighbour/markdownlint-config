// @ts-check

/**
 * `title-case-style`: letter case style for headings.
 *
 * Vendored from markdownlint-rule-title-case-style 0.4.3
 * (https://github.com/greyscaled/markdownlint-rule-title-case-style).
 * The npm package depends on markdownlint ^0.31.1, which installs a vulnerable
 * markdown-it (13.0.1) in every consuming project. Its runtime code does not
 * use markdownlint, so this package ships the rule code instead.
 *
 * Changes from 0.4.3:
 *
 * - The seven modules of the package are in this one file.
 * - JSDoc types for the TypeScript check of this repository.
 * - `information` and the bug report link point to this repository.
 *
 * The behaviour is unchanged.
 *
 * MIT License
 *
 * Copyright (c) 2023 Grey Barkans
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

import { titleCase } from "title-case";

/**
 * @typedef {import("markdownlint").MarkdownItToken} MarkdownItToken
 * @typedef {import("markdownlint").Rule} Rule
 * @typedef {import("markdownlint").RuleOnError} RuleOnError
 * @typedef {import("markdownlint").RuleParams} RuleParams
 */

/**
 * @typedef {object} TitleCaseStyleConfig
 * @property {"sentence" | "title"} case
 * @property {string[]} ignore
 */

/**
 * @typedef {object} Violation
 * @property {string} detail
 * @property {{ deleteCount: number, editColumn: number, insertText: string, lineNumber: number }} fixInfo
 * @property {number} lineNumber
 */

/**
 * @typedef {"chars" | "fquote" | "paren" | "quote" | "terminal" | "uppercase" | "whitespace"} TokenGroup
 */

const issueTracker = "https://github.com/davidsneighbour/markdownlint-config/issues";

class TitleCaseStyleError extends Error {
  /**
   * @param {string} err
   * @param {boolean} [internal]
   */
  constructor(err, internal = false) {
    let msg = `title-case-style: ${err}`;
    if (internal) {
      msg += `: this may be an error with title-case-style; file a bug report: ${issueTracker}`;
    }
    super(msg);
  }
}

/** @type {TitleCaseStyleConfig} */
export const defaultRuleConfig = {
  case: "sentence",
  ignore: [],
};

/**
 * @param {unknown} config
 * @returns {TitleCaseStyleConfig}
 */
const parseConf = (config) => {
  /** @type {TitleCaseStyleConfig} */
  const result = {
    ...defaultRuleConfig,
  };
  if (!config || typeof config !== "object") {
    return result;
  }
  if ("case" in config) {
    if (typeof config.case !== "string") {
      throw new TitleCaseStyleError(`config: case: expected 'string', got '${typeof config.case}'`);
    }
    switch (config.case) {
      case "sentence":
        result.case = "sentence";
        break;
      case "title":
        result.case = "title";
        break;
      default:
        throw new TitleCaseStyleError(`config: case: expected ['sentence', 'title'], got '${config.case}'`);
    }
  }
  if ("ignore" in config) {
    if (!Array.isArray(config.ignore)) {
      throw new TitleCaseStyleError(`config: ignore: expected 'array', got '${typeof config.ignore}'`);
    }
    const invalidTypes = config.ignore.filter((v) => typeof v !== "string");
    if (invalidTypes.length) {
      throw new TitleCaseStyleError(`config: ignore: ignore must be of type string[]`);
    }
    result.ignore = config.ignore;
  }
  return result;
};

/**
 * @param {readonly MarkdownItToken[]} tokens
 * @returns {MarkdownItToken[]} The inline tokens of all headings.
 */
const filterHeadings = (tokens) => {
  /** @type {MarkdownItToken[]} */
  const result = [];
  /** @type {MarkdownItToken | null} */
  let heading = null;
  for (const token of tokens) {
    if (token.type === "heading_open") {
      heading = token;
    } else if (token.type === "heading_close") {
      heading = null;
    } else if (token.type === "inline" && heading) {
      result.push(token);
    }
  }
  return result;
};

const reToken =
  /(?<paren>[(){}[\]])|(?<term>[!.?])|(?<upper>[^\s!.?\p{Ll}]{2,}(?=[\s!.?]|$))|(?<quote>"[^"]+")|(?<fquote>“[^“”]+”)|(?<chars>[^(){}[\]!.?\s]+)|(?<ws>.)/gu;

/**
 * @param {string} str
 * @returns {{ group: TokenGroup, value: string }[]}
 */
const tokenizer = (str) => {
  /** @type {{ group: TokenGroup, value: string }[]} */
  const tokens = [];
  const matches = str.matchAll(reToken);
  for (const match of matches) {
    const [value] = match;
    /** @type {TokenGroup} */
    let group = "chars";
    if (typeof match.groups?.["fquote"] !== "undefined") {
      group = "fquote";
    }
    if (typeof match.groups?.["paren"] !== "undefined") {
      group = "paren";
    }
    if (typeof match.groups?.["quote"] !== "undefined") {
      group = "quote";
    }
    if (typeof match.groups?.["term"] !== "undefined") {
      group = "terminal";
    }
    if (typeof match.groups?.["upper"] !== "undefined") {
      group = "uppercase";
    }
    if (typeof match.groups?.["ws"] !== "undefined") {
      group = "whitespace";
    }
    tokens.push({
      group,
      value,
    });
  }
  return tokens;
};

const reAlphanumeric = /[\p{L}\d]+/gu;

/** @param {string} str */
export const lower = (str) => {
  return str.replace(reAlphanumeric, (s) => {
    return s.charAt(0).toLocaleLowerCase() + s.slice(1);
  });
};

/** @param {string} str */
export const upper = (str) => {
  return str.replace(reAlphanumeric, (s, /** @type {number} */ i) => {
    if (i > 0) {
      return s;
    }
    return s.charAt(0).toLocaleUpperCase() + s.slice(1);
  });
};

/**
 * @param {string} str
 * @param {boolean} [midSentence]
 * @param {readonly string[]} [ignore]
 */
const sentenceCase = (str, midSentence = false, ignore = []) => {
  let result = "";
  let isStart = !midSentence;
  for (const token of tokenizer(str)) {
    switch (token.group) {
      case "chars":
        if (ignore.includes(token.value)) {
          if (isStart) isStart = false;
          result += token.value;
          break;
        }
        if (isStart) {
          result += upper(token.value);
          isStart = false;
          break;
        }
        result += lower(token.value);
        break;
      case "terminal":
        result += token.value;
        isStart = true;
        break;
      case "fquote":
      case "quote":
      case "uppercase":
        result += token.value;
        if (isStart) {
          isStart = false;
        }
        break;
      case "paren":
      case "whitespace":
      default:
        result += token.value;
    }
  }
  return result;
};

/**
 * @param {MarkdownItToken} inlineToken
 * @param {TitleCaseStyleConfig} conf
 * @returns {Violation[]}
 */
const lintInline = (inlineToken, conf) => {
  if (inlineToken.type !== "inline") {
    throw new TitleCaseStyleError(`lint: invalid token: expected 'inline', got '${inlineToken.type}'`, true);
  }
  const children = inlineToken.children ?? [];
  if (!inlineToken.content || !children.length) {
    return [];
  }
  /** @type {Violation[]} */
  const violations = [];
  let ctx = "text";
  let midSentence = false;
  for (const [i, child] of [...children].entries()) {
    switch (child.type) {
      case "code_inline":
        if (i === 0) midSentence = true;
        break;
      case "link_open":
        if (i === 0) midSentence = true;
        ctx = "link";
        break;
      case "link_close":
        ctx = "text";
        break;
      case "text": {
        if (ctx === "link") {
          if (i === 0) midSentence = true;
          continue;
        }
        if (child.content === "") {
          continue;
        }
        let expected = "";
        if (conf.case === "title") {
          expected = titleCase(child.content);
        } else {
          expected = sentenceCase(child.content, midSentence, conf.ignore);
        }
        if (child.content !== expected) {
          violations.push({
            detail: `Expected: '${expected}'; Actual: '${child.content}'`,
            fixInfo: {
              deleteCount: child.content.length,
              editColumn: inlineToken.line.indexOf(child.content) + 1,
              insertText: expected,
              lineNumber: inlineToken.lineNumber,
            },
            lineNumber: inlineToken.lineNumber,
          });
        }
        midSentence = true;
        break;
      }
      case "em_open":
      case "em_close":
      case "image":
      case "strong_open":
      case "strong_close":
      default:
        continue;
    }
  }
  return violations;
};

/**
 * A legacy markdownlint rule: it has no `parser` property, so markdownlint
 * passes the markdown-it tokens in `params.tokens`.
 *
 * @type {Omit<Rule, "function" | "parser"> & {
 *   function: (params: RuleParams & { tokens: readonly MarkdownItToken[] }, onError: RuleOnError) => void
 * }}
 */
const rule = {
  description: "Letter case style",
  function: (params, onError) => {
    const conf = parseConf(params.config);
    for (const heading of filterHeadings(params.tokens)) {
      const violations = lintInline(heading, conf);
      for (const violation of violations) {
        onError({
          detail: violation.detail,
          fixInfo: violation.fixInfo,
          lineNumber: violation.lineNumber,
        });
      }
    }
  },
  information: new URL("https://github.com/davidsneighbour/markdownlint-config#title-case-style"),
  names: ["title-case-style"],
  tags: ["headers", "headings"],
};

export default rule;
