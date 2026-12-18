"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");

const source = fs.readFileSync("ios-keyboard/KeyboardViewController.swift", "utf8");

assert.match(source, /private var keyActions: \[ObjectIdentifier: \(\) -> Void\]/);
assert.match(source, /private func registerKeyAction\(_ action: @escaping \(\) -> Void, for button: UIButton\)/);
assert.match(source, /@objc private func handleRegisteredKeyAction\(_ sender: UIButton\)/);
assert.equal((source.match(/registerKeyAction\(action, for: button\)/g) || []).length, 2,
  "both keyboard button factories must use the shared target/action dispatcher");
assert.doesNotMatch(source, /UIAction \{ _ in action\(\) \}/,
  "generic keyboard keys must not use the previous per-button UIAction route");
assert.match(source, /textDocumentProxy\.insertText\(/,
  "normal keys and commands must continue inserting text through UITextDocumentProxy");
assert.match(source, /isShifted \? key\.uppercased\(\) : key\.lowercased\(\)/,
  "smart parameter entry must use the same shift/case behavior as normal typing");

console.log("Keyboard input action contract passed.");
