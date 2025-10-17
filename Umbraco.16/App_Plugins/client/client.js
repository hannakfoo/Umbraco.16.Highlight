const i = [
  {
    type: "tiptapExtension",
    kind: "button",
    alias: "My Highlight Tiptap Extension",
    name: "My.Tiptap.Highlight",
    api: () => import("./highlight.tiptap-api-DWsZz8RA.js"),
    meta: {
      icon: "icon-thumbnail-list",
      label: "Highlight",
      group: "#tiptap_extGroup_formatting"
    }
  },
  {
    type: "tiptapToolbarExtension",
    kind: "button",
    alias: "My.Tiptap.Toolbar.Highlight",
    name: "My Highlight Tiptap Toolbar Extension",
    js: () => import("./highlight.tiptap-toolbar-api-CFpndngQ.js"),
    forExtensions: ["My.Tiptap.Highlight"],
    meta: {
      alias: "highlight",
      icon: "icon-brush",
      label: "Highlight"
    }
  }
];
export {
  i as manifests
};
//# sourceMappingURL=client.js.map
