# acf-wysiwyg-paste-policy.js

**Source** · `resources/js/admin/acf-wysiwyg-paste-policy.js`  
**Category** · Editor tooling  
**Size** · 425 source lines

Applies the ACF WYSIWYG paste policy in the WordPress editor.

[Subsystem guide](../../../../07-runtime.md) · [Source index](../../../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `ready` | `callback` | Implicit | 58 |
| `getEditorWrap` | `editorId` | Implicit | 67 |
| `getPolicyFromWrap` | `wrap` | Implicit | 71 |
| `getPolicyForEditor` | `editor` | Implicit | 89 |
| `isSafeUrl` | `value` | Implicit | 95 |
| `sanitizeLinkAttributes` | `element` | Implicit | 103 |
| `sanitizeLimitedAttributes` | `element` | Implicit | 133 |
| `sanitizeBroadAttributes` | `element` | Implicit | 144 |
| `unwrap` | `element` | Implicit | 160 |
| `wrapChildren` | `element, wrappers` | Implicit | 174 |
| `getFormattingWrappers` | `element` | Implicit | 206 |
| `sanitizeChildren` | `parent, policy` | Implicit | 225 |
| `sanitizeNode` | `node, policy` | Implicit | 231 |
| `sanitizeHtml` | `html, policy` | Implicit | 278 |
| `attachTextarea` | `textarea` | Implicit | 292 |
| `attachTextareas` | `root` | Implicit | 317 |
| `shouldHideQuicktagButton` | `buttonKey, policy` | Implicit | 323 |
| `getQuicktagButtonKey` | `button` | Implicit | 335 |
| `syncQuicktagButtons` | `wrap, policy` | Implicit | 348 |
| `attachTinyMceEditor` | `editor` | Implicit | 366 |
| `attachTinyMceEditors` | None | Implicit | 381 |
| `watchTinyMce` | None | Implicit | 389 |
