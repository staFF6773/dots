#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const HOME = process.env.HOME || homedir();
const EXT_DIR = join(HOME, ".vscode-oss", "extensions", "caelestia.caelestia-theme-1.0.0");
const THEME_FILE = join(EXT_DIR, "themes", "caelestia-color-theme.json");
const SETTINGS_FILE = join(HOME, ".config", "VSCodium", "User", "settings.json");

function load() {
  if (process.env.SCHEME_COLOURS) {
    try {
      return { colours: JSON.parse(process.env.SCHEME_COLOURS), mode: process.env.SCHEME_MODE || "dark" };
    } catch {}
  }
  const data = JSON.parse(readFileSync(join(HOME, ".local/state/caelestia/scheme.json"), "utf8"));
  return { colours: data.colours, mode: data.mode || "dark" };
}

const { colours, mode } = load();

const alpha = (hex, pct) => {
  const h = hex.replace("#", "").slice(0, 6);
  const a = Math.round((parseInt(pct, 10) / 100) * 255).toString(16).padStart(2, "0");
  return `#${h}${a}`;
};

const c = (key, fallback = "000000") => {
  const hex = colours[key] || fallback;
  return `#${hex.replace("#", "").slice(0, 6)}`;
};

const TERM = Array.from({ length: 16 }, (_, i) => c(`term${i}`));

const tokenColors = [
  { scope: "comment", settings: { foreground: c("subtext0"), fontStyle: "italic" } },
  { scope: ["comment.block", "comment.line", "comment.documentation"], settings: { foreground: c("subtext0"), fontStyle: "italic" } },

  { scope: ["keyword", "keyword.control", "keyword.operator.keyword", "keyword.other.important"], settings: { foreground: c("pink") } },
  { scope: ["keyword.operator", "keyword.operator.expression", "keyword.operator.comparison"], settings: { foreground: c("sapphire") } },
  { scope: "constant.language.boolean", settings: { foreground: c("peach") } },
  { scope: "constant.character.escape", settings: { foreground: c("pink") } },
  { scope: ["constant", "constant.language", "constant.other"], settings: { foreground: c("peach") } },
  { scope: ["constant.numeric", "constant.numeric.float", "constant.numeric.integer"], settings: { foreground: c("peach") } },

  { scope: ["entity.name.function", "entity.name.function.member"], settings: { foreground: c("blue") } },
  { scope: "support.function", settings: { foreground: c("blue") } },
  { scope: ["entity.name.function.special", "support.function.magic"], settings: { foreground: c("blue") } },
  { scope: "entity.name.function.declaration", settings: { foreground: c("blue") } },

  { scope: ["storage.type", "storage.type.return", "storage.type.function"], settings: { foreground: c("yellow") } },
  { scope: ["support.type", "support.type.primitive"], settings: { foreground: c("text") } },
  { scope: ["entity.name.type", "entity.name.type.class"], settings: { foreground: c("yellow") } },
  { scope: "entity.name.type.interface", settings: { foreground: c("yellow") } },
  { scope: "meta.type.super", settings: { foreground: c("yellow"), fontStyle: "italic" } },
  { scope: "entity.other.inherited-class", settings: { foreground: c("yellow") } },

  { scope: "string", settings: { foreground: c("green") } },
  { scope: "string.regexp", settings: { foreground: c("sky") } },
  { scope: ["string.other.link", "markup.underline.link", "string.unquoted.url"], settings: { foreground: c("teal"), fontStyle: "underline" } },
  { scope: ["string.interpolated", "string.template"], settings: { foreground: c("green") } },

  { scope: ["variable", "variable.language", "variable.other"], settings: { foreground: c("text") } },
  { scope: ["variable.member", "variable.object.property", "support.variable.property"], settings: { foreground: c("teal") } },
  { scope: ["variable.parameter"], settings: { foreground: c("teal"), fontStyle: "italic" } },
  { scope: ["variable.other.constant", "variable.other.readwrite"], settings: { foreground: c("peach") } },
  { scope: ["variable.language.special", "env var"], settings: { foreground: c("text"), fontStyle: "italic" } },

  { scope: "support.variable.magic", settings: { foreground: c("peach") } },
  { scope: "entity.name.tag", settings: { foreground: c("yellow") } },
  { scope: "entity.other.attribute-name", settings: { foreground: c("yellow"), fontStyle: "italic" } },
  { scope: ["punctuation", "punctuation.section", "punctuation.separator", "punctuation.definition"], settings: { foreground: c("subtext1") } },
  { scope: "punctuation.definition.tag", settings: { foreground: c("subtext1") } },

  { scope: "meta.import", settings: { foreground: c("blue") } },
  { scope: ["storage.modifier", "keyword.modifier"], settings: { foreground: c("pink") } },
  { scope: "keyword.other.member", settings: { foreground: c("sky") } },

  { scope: "markup.bold", settings: { foreground: c("red"), fontStyle: "bold" } },
  { scope: "markup.italic", settings: { foreground: c("red"), fontStyle: "italic" } },
  { scope: "markup.heading", settings: { foreground: c("blue"), fontStyle: "bold" } },
  { scope: "markup.quote", settings: { foreground: c("teal"), fontStyle: "italic" } },
  { scope: "markup.list", settings: { foreground: c("sky") } },
  { scope: "markup.inline.raw", settings: { foreground: c("teal") } },
  { scope: "markup.fenced_code.block", settings: { foreground: c("teal") } },
  { scope: "markup.inserted", settings: { foreground: c("green") } },
  { scope: "markup.deleted", settings: { foreground: c("red") } },

  { scope: "variable.other.jsdoc", settings: { foreground: c("subtext0") } },
];

const semanticTokenColors = {
  boolean: { foreground: c("peach") },
  number: { foreground: c("peach") },
  string: { foreground: c("green") },
  regexp: { foreground: c("sky") },
  comment: { foreground: c("subtext0"), fontStyle: "italic" },
  keyword: { foreground: c("pink") },
  function: { foreground: c("blue") },
  method: { foreground: c("blue") },
  variable: { foreground: c("text") },
  parameter: { foreground: c("teal"), fontStyle: "italic" },
  property: { foreground: c("teal") },
  type: { foreground: c("yellow") },
  interface: { foreground: c("yellow") },
  namespace: { foreground: c("sky") },
  enum: { foreground: c("peach") },
  enumMember: { foreground: c("sky") },
  struct: { foreground: c("yellow") },
  decorator: { foreground: c("sky") },
  event: { foreground: c("red") },
  class: { foreground: c("yellow") },
  "class.declaration": { foreground: c("yellow") },
  member: { foreground: c("sky") },
  typeParameter: { foreground: c("yellow") },
  macro: { foreground: c("pink") },
  label: { foreground: c("peach") },
  meta: { foreground: c("pink") },
  operator: { foreground: c("sapphire") },
};

const colors = {
  "focusBorder": alpha(c("primary"), 80),
  "foreground": c("onSurface"),
  "descriptionForeground": c("onSurfaceVariant"),
  "errorForeground": c("error"),
  "warningForeground": c("yellow"),
  "infoForeground": c("blue"),

  "window.activeBorder": c("primary"),
  "window.activeCaption": c("onSurface"),
  "window.inactiveCaption": c("onSurfaceVariant"),

  "titleBar.activeBackground": c("surface"),
  "titleBar.activeForeground": c("onSurface"),
  "titleBar.inactiveBackground": c("surface"),
  "titleBar.inactiveForeground": c("onSurfaceVariant"),
  "titleBar.border": alpha(c("surfaceVariant"), 60),

  "activityBar.background": c("surface"),
  "activityBar.foreground": c("onSurface"),
  "activityBar.inactiveForeground": c("onSurfaceVariant"),
  "activityBarActiveBorder": c("primary"),
  "activityBarBadge.background": c("primary"),
  "activityBarBadge.foreground": c("onPrimary"),

  "sideBar.background": c("surface"),
  "sideBarSectionHeader.background": c("surfaceContainerLow"),
  "sideBarSectionHeader.foreground": c("onSurfaceVariant"),
  "sideBar.foreground": c("onSurface"),
  "sideBar.border": alpha(c("surfaceVariant"), 60),

  "editorGroup.border": c("surfaceVariant"),
  "editorGroupHeader.tabsBackground": c("surface"),
  "editorGroupHeader.tabsBorder": c("surfaceVariant"),
  "editorPane.background": c("surface"),
  "editorGroup.emptyBackground": c("surface"),
  "editorGroup.dropIntoPromptBackground": alpha(c("primary"), 15),
  "editorGroup.dropIntoPromptForeground": c("onSurface"),

  "tab.activeBackground": c("surfaceContainerHigh"),
  "tab.activeForeground": c("text"),
  "tab.activeBorder": c("primary"),
  "tab.inactiveBackground": c("surface"),
  "tab.inactiveForeground": c("onSurfaceVariant"),
  "tab.border": alpha(c("surfaceVariant"), 60),
  "tab.hoverBackground": c("surfaceContainerLow"),
  "tab.hoverForeground": c("onSurface"),
  "tab.unfocusedActiveBackground": c("surfaceContainerLow"),
  "tab.unfocusedActiveForeground": c("onSurfaceVariant"),

  "statusBar.background": c("surfaceContainer"),
  "statusBar.foreground": c("onSurface"),
  "statusBar.border": c("surfaceVariant"),
  "statusBar.noFolderBackground": c("surfaceContainer"),
  "statusBarItem.activeBackground": alpha(c("primary"), 15),
  "statusBarItem.hoverBackground": alpha(c("primary"), 20),
  "statusBarItem.remoteBackground": c("primary"),
  "statusBarItem.remoteForeground": c("onPrimary"),
  "statusBarItem.prominentBackground": c("primary"),
  "statusBarItem.prominentForeground": c("onPrimary"),
  "statusBarItem.errorBackground": c("error"),
  "statusBarItem.errorForeground": c("onError"),
  "statusBarItem.warningBackground": c("yellow"),
  "statusBarItem.warningForeground": c("onTertiary"),

  "panel.background": c("surface"),
  "panel.border": c("surfaceVariant"),
  "panelSectionHeader.background": c("surfaceContainerLow"),
  "panelSectionHeader.foreground": c("onSurface"),
  "panelTitle.activeForeground": c("primary"),
  "panelTitle.activeBorder": c("primary"),
  "panelTitle.inactiveForeground": c("onSurfaceVariant"),

  "editor.background": c("surface"),
  "editor.foreground": c("text"),
  "editorLineNumber.foreground": c("overlay1"),
  "editorLineNumber.activeForeground": c("text"),
  "editorCursor.foreground": c("primary"),
  "editor.selectionBackground": alpha(c("primary"), 30),
  "editor.selectionHighlightBackground": alpha(c("primary"), 15),
  "editor.inactiveSelectionBackground": alpha(c("primary"), 15),
  "editor.wordHighlightBackground": alpha(c("yellow"), 15),
  "editor.wordHighlightStrongBackground": alpha(c("primary"), 20),
  "editor.findMatchBackground": alpha(c("yellow"), 8),
  "editor.findMatchHighlightBackground": alpha(c("yellow"), 15),
  "editor.findRangeHighlightBackground": alpha(c("yellow"), 15),
  "editor.lineHighlightBackground": alpha(c("surfaceContainerHigh"), 45),
  "editor.lineHighlightBorder": "#00000000",
  "editorLink.activeForeground": c("klink"),
  "editorIndentGuide.background": alpha(c("surfaceVariant"), 40),
  "editorIndentGuide.activeBackground": alpha(c("surfaceVariant"), 90),
  "editorBracketMatch.background": "#00000000",
  "editorBracketMatch.border": c("primary"),
  "editorBracketHighlight.foreground1": c("blue"),
  "editorBracketHighlight.foreground2": c("sky"),
  "editorBracketHighlight.foreground3": c("peach"),
  "editorBracketHighlight.foreground4": c("green"),
  "editorBracketHighlight.foreground5": c("pink"),
  "editorBracketHighlight.foreground6": c("sapphire"),
  "editorRuler.foreground": alpha(c("surfaceVariant"), 60),
  "editorWhitespace.foreground": alpha(c("overlay1"), 60),
  "editorWidget.background": c("surfaceContainerHigh"),
  "editorWidget.border": c("outline"),
  "editorWidget.foreground": c("onSurface"),
  "editorSuggestWidget.background": c("surfaceContainerHigh"),
  "editorSuggestWidget.border": c("outline"),
  "editorSuggestWidget.foreground": c("onSurface"),
  "editorSuggestWidget.selectedBackground": alpha(c("primary"), 20),
  "editorSuggestWidget.highlightForeground": c("primary"),
  "editorHoverWidget.background": c("surfaceContainerHigh"),
  "editorHoverWidget.border": c("outline"),
  "editorHoverWidget.foreground": c("onSurface"),
  "editorGutter.background": c("surface"),
  "editorGutter.modifiedBackground": c("peach"),
  "editorGutter.addedBackground": c("green"),
  "editorGutter.deletedBackground": c("red"),
  "editorOverviewRuler.border": "#00000000",
  "editorFoldPlaceholder": c("overlay1"),
  "editorGroup.dropBackground": alpha(c("primary"), 12),

  "input.background": c("surfaceContainerHigh"),
  "input.foreground": c("onSurface"),
  "input.border": c("surfaceVariant"),
  "input.placeholderForeground": c("onSurfaceVariant"),
  "inputOption.activeBackground": alpha(c("primary"), 20),
  "inputOption.activeBorder": c("primary"),
  "inputOption.activeForeground": c("onSurface"),
  "inputValidation.errorBackground": alpha(c("error"), 20),
  "inputValidation.errorForeground": c("onSurface"),
  "inputValidation.errorBorder": c("error"),
  "inputValidation.warningBackground": alpha(c("yellow"), 15),
  "inputValidation.warningForeground": c("yellow"),
  "inputValidation.warningBorder": c("yellow"),
  "inputValidation.infoBackground": alpha(c("blue"), 15),
  "inputValidation.infoForeground": c("blue"),
  "inputValidation.infoBorder": c("blue"),

  "dropdown.background": c("surfaceContainerHigh"),
  "dropdown.border": c("surfaceVariant"),
  "dropdown.foreground": c("onSurface"),
  "list.activeSelectionBackground": alpha(c("primary"), 20),
  "list.activeSelectionForeground": c("onSurface"),
  "list.hoverBackground": alpha(c("surfaceVariant"), 30),
  "list.hoverForeground": c("onSurface"),
  "list.inactiveSelectionBackground": alpha(c("primary"), 15),
  "list.inactiveSelectionForeground": c("onSurface"),
  "list.focusBackground": alpha(c("primary"), 20),
  "list.focusForeground": c("onSurface"),
  "list.highlightForeground": c("primary"),
  "listFilterWidget.background": c("surfaceContainerHigh"),
  "listFilterWidget.noMatchesOutline": c("error"),
  "quickInput.background": c("surfaceContainerHigh"),
  "quickInput.foreground": c("onSurface"),
  "quickInputList.focusBackground": alpha(c("primary"), 20),

  "button.background": c("primary"),
  "button.foreground": c("onPrimary"),
  "button.hoverBackground": c("inversePrimary", c("primary")),
  "button.secondaryBackground": c("surfaceVariant"),
  "button.secondaryForeground": c("onSurface"),
  "button.secondaryHoverBackground": alpha(c("surfaceVariant"), 85),
  "checkbox.background": c("surfaceContainerHigh"),
  "checkbox.border": c("surfaceVariant"),
  "checkbox.foreground": c("primary"),

  "badge.background": c("primary"),
  "badge.foreground": c("onPrimary"),
  "progressBar.background": c("primary"),
  "pickerGroup.foreground": c("primary"),
  "pickerGroup.border": c("surfaceVariant"),
  "sash.hoverBorder": c("primary"),
  "textLink.foreground": c("klink"),
  "textLink.activeForeground": c("primary"),
  "textPreformat.foreground": c("teal"),
  "welcomePage.tileBackground": c("surfaceContainerHigh"),
  "welcomePage.tileHoverBackground": c("surfaceContainerHighest"),
  "welcomePage.buttonBackground": c("primary"),
  "welcomePage.buttonHoverBackground": c("inversePrimary", c("primary")),
  "walkThrough.embeddedEditorBackground": c("surface"),
  "welcomePage.background": c("surface"),

  "scrollbar.shadow": "#00000000",
  "scrollbarSlider.background": alpha(c("surfaceVariant"), 40),
  "scrollbarSlider.hoverBackground": alpha(c("surfaceVariant"), 60),
  "scrollbarSlider.activeBackground": alpha(c("primary"), 60),

  "minimap.background": c("surface"),
  "minimapSlider.background": alpha(c("surfaceVariant"), 40),
  "minimapSlider.hoverBackground": alpha(c("surfaceVariant"), 60),
  "minimapSlider.activeBackground": alpha(c("primary"), 60),
  "minimap.findMatchHighlight": alpha(c("yellow"), 50),

  "terminal.background": c("surface"),
  "terminal.foreground": c("text"),
  "terminalCursor.foreground": c("primary"),
  "terminalCursor.background": c("onPrimary"),
  "terminal.selectionBackground": alpha(c("primary"), 30),
  "terminal.ansiBlack": TERM[0],
  "terminal.ansiRed": TERM[1],
  "terminal.ansiGreen": TERM[2],
  "terminal.ansiYellow": TERM[3],
  "terminal.ansiBlue": TERM[4],
  "terminal.ansiMagenta": TERM[5],
  "terminal.ansiCyan": TERM[6],
  "terminal.ansiWhite": TERM[7],
  "terminal.ansiBrightBlack": TERM[8],
  "terminal.ansiBrightRed": TERM[9],
  "terminal.ansiBrightGreen": TERM[10],
  "terminal.ansiBrightYellow": TERM[11],
  "terminal.ansiBrightBlue": TERM[12],
  "terminal.ansiBrightMagenta": TERM[13],
  "terminal.ansiBrightCyan": TERM[14],
  "terminal.ansiBrightWhite": TERM[15],
  "terminalCommandGuide.foreground": c("primary"),

  "diffEditor.background": c("surface"),
  "diffEditor.insertedTextBackground": alpha(c("green"), 12),
  "diffEditor.removedTextBackground": alpha(c("red"), 12),
  "diffEditor.insertedLineBackground": alpha(c("green"), 8),
  "diffEditor.removedLineBackground": alpha(c("red"), 8),
  "diffEditor.diagonalFill": c("surfaceVariant"),

  "debugToolBar.background": c("surfaceContainerHigh"),
  "debugIcon.breakpointForeground": c("red"),
  "debugConsole.errorForeground": c("error"),
  "debugConsole.warningForeground": c("yellow"),
  "debugConsole.infoForeground": c("blue"),
  "debugConsole.sourceForeground": c("subtext0"),

  "notifications.background": c("surfaceContainerHigh"),
  "notifications.foreground": c("onSurface"),
  "notificationCenter.border": c("surfaceVariant"),
  "notificationCenterHeader.background": c("surfaceContainerHighest"),
  "notificationToast.border": c("surfaceVariant"),
  "notificationLink.foreground": c("klink"),
  "notificationErrorIcon.foreground": c("error"),
  "notificationWarningIcon.foreground": c("yellow"),
  "notificationInfoIcon.foreground": c("blue"),

  "breadcrumb.foreground": c("onSurfaceVariant"),
  "breadcrumb.focusForeground": c("onSurface"),
  "breadcrumb.activeSelectionForeground": c("onSurface"),
  "menu.background": c("surfaceContainerHigh"),
  "menu.foreground": c("onSurface"),
  "menu.selectionBackground": alpha(c("primary"), 20),
  "menu.selectionForeground": c("onSurface"),
  "menubar.selectionBackground": alpha(c("primary"), 20),
  "menubar.selectionForeground": c("onSurface"),
  "menubar.selectionBorder": c("surfaceVariant"),

  "settings.headerForeground": c("onSurface"),
  "settings.modifiedItemIndicator": c("primary"),
  "settings.rowHoverBackground": alpha(c("surfaceVariant"), 25),
  "settings.checkboxBackground": c("surfaceContainerHigh"),
  "settings.checkboxBorder": c("surfaceVariant"),
  "settings.textInputBackground": c("surfaceContainerHigh"),
  "settings.textInputForeground": c("onSurface"),
  "settings.dropdownBackground": c("surfaceContainerHigh"),
  "settings.dropdownForeground": c("onSurface"),

  "problemsErrorIcon.foreground": c("error"),
  "problemsWarningIcon.foreground": c("yellow"),
  "problemsInfoIcon.foreground": c("blue"),
  "problemsHintIcon.foreground": c("success", c("green")),

  "gitDecoration.modifiedResourceForeground": c("peach"),
  "gitDecoration.deletedResourceForeground": c("red"),
  "gitDecoration.untrackedResourceForeground": c("green"),
  "gitDecoration.ignoredResourceForeground": c("overlay1"),
  "gitDecoration.conflictingResourceForeground": c("peach"),
  "gitDecoration.submoduleResourceForeground": c("blue"),
  "gitDecoration.stageModifiedResourceForeground": c("peach"),
  "gitDecoration.stageDeletedResourceForeground": c("red"),
  "gitDecoration.addedResourceForeground": c("green"),
  "gitDecoration.renamedResourceForeground": c("sky"),

  "editorOverviewRuler.errorForeground": c("error"),
  "editorOverviewRuler.warningForeground": c("yellow"),
  "editorOverviewRuler.infoForeground": c("blue"),
  "editorOverviewRuler.modifiedForeground": c("peach"),
  "editorOverviewRuler.addedForeground": c("green"),
  "editorOverviewRuler.deletedForeground": c("red"),
  "editorOverviewRuler.bracketMatchForeground": c("primary"),

  "commandCenter.background": c("surfaceContainerLow"),
  "commandCenter.foreground": c("onSurface"),
  "commandCenter.activeBackground": c("surfaceContainerHigh"),
  "commandCenter.border": c("surfaceVariant"),
  "commandCenter.activeBorder": c("primary"),

  "merge.currentHeaderBackground": alpha(c("green"), 20),
  "merge.incomingHeaderBackground": alpha(c("blue"), 20),
  "merge.commonContentBackground": alpha(c("surfaceVariant"), 30),
  "merge.currentContentBackground": alpha(c("green"), 8),
  "merge.incomingContentBackground": alpha(c("blue"), 8),

  "symbolIcon.constantForeground": c("peach"),
  "symbolIcon.functionForeground": c("blue"),
  "symbolIcon.classForeground": c("yellow"),
  "symbolIcon.methodForeground": c("blue"),
  "symbolIcon.variableForeground": c("text"),
  "symbolIcon.stringForeground": c("green"),
  "symbolIcon.numberForeground": c("peach"),
  "symbolIcon.keywordForeground": c("pink"),
  "symbolIcon.namespaceForeground": c("sky"),

  "inlineChat.background": c("surfaceContainerHigh"),
  "inlineChat.border": c("surfaceVariant"),
  "inlineChat.regionHighlight": alpha(c("primary"), 15),
  "inlineChat.diffInserted": alpha(c("green"), 20),
  "inlineChat.diffRemoved": alpha(c("red"), 20),

  "editor.selectionHighlightBorder": "#00000000",
  "editor.findMatchBorder": "#00000000",
  "editor.findMatchHighlightBorder": "#00000000",
};

const packageJson = {
  name: "caelestia-theme",
  displayName: "Caelestia",
  description: "Tema dinamico de Caelestia para VSCodium",
  version: "1.0.0",
  publisher: "caelestia",
  license: "MIT",
  engines: { vscode: "^1.0.0" },
  categories: ["Themes"],
  contributes: {
    themes: [
      {
        label: "Caelestia",
        uiTheme: mode === "light" ? "vs" : "vs-dark",
        path: "./themes/caelestia-color-theme.json",
      },
    ],
  },
};

for (const stale of ["caelestia-theme"]) {
  rmSync(join(HOME, ".vscode-oss", "extensions", stale), { recursive: true, force: true });
}

mkdirSync(join(EXT_DIR, "themes"), { recursive: true });
writeFileSync(join(EXT_DIR, "package.json"), JSON.stringify(packageJson, null, 2) + "\n");
writeFileSync(
  THEME_FILE,
  JSON.stringify(
    { name: "Caelestia", type: mode === "light" ? "light" : "dark", semanticHighlighting: true, colors, tokenColors, semanticTokenColors },
    null,
    2
  ) + "\n"
);

let settings = {};
try {
  settings = JSON.parse(readFileSync(SETTINGS_FILE, "utf8"));
} catch {
  settings = {};
}

settings["workbench.colorTheme"] = "Caelestia";
settings["window.autoDetectColorScheme"] = false;
settings["workbench.preferredDarkColorTheme"] = "Caelestia";
settings["workbench.preferredLightColorTheme"] = "Caelestia";
settings["editor.semanticHighlighting.enabled"] = true;

delete settings["workbench.colorCustomizations"];
delete settings["editor.tokenColorCustomizations"];
delete settings["editor.semanticTokenColorCustomizations"];

mkdirSync(join(HOME, ".config", "VSCodium", "User"), { recursive: true });
writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 4) + "\n");

console.log(`[caelestia] VSCodium theme escrito (${mode}): ${EXT_DIR}`);