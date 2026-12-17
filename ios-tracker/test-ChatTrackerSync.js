"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const group = "group.com.gtiphonextools.shared";
const read = file => fs.readFileSync(path.join(root, file), "utf8");

const entitlements = read("ios-native/App.entitlements");
assert.match(entitlements, new RegExp(`<string>${group.replaceAll(".", "\\.")}</string>`));

const keyboard = read("ios-keyboard/KeyboardViewController.swift");
const broadcast = read("ios-broadcast/SampleHandler.swift");
const nativePlugin = read("ios-native/SharedCommandsPlugin.swift");
const runtime = read("ios-tracker/ChatTrackerRuntime.js");
for (const [name, source] of [
  ["keyboard", keyboard],
  ["ReplayKit", broadcast],
  ["app bridge", nativePlugin]
]) {
  assert.ok(source.includes(group), `${name} must use the shared App Group identifier`);
}

assert.match(keyboard, /gtiTrackerNativeQueue/);
assert.match(keyboard, /keyboardTrackerAckVersion/);
assert.match(keyboard, /trackerSyncVersion/);
assert.match(broadcast, /gtiTrackerNativeQueue/);
assert.match(broadcast, /trackerSyncVersion/);
assert.match(nativePlugin, /gtiTrackerNativeQueue/);
assert.match(nativePlugin, /Tracker queue was not confirmed in the shared App Group/);
assert.match(nativePlugin, /keyboardTrackerAckVersion/);
assert.match(runtime, /keyboardTrackerAckVersion/);
assert.match(runtime, /Клавиатура подтвердила получение репорта/);

console.log("Chat Tracker App Group source contract passed.");
