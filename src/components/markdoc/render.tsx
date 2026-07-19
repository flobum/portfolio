import React from "react";
import Markdoc from "@markdoc/markdoc";
import type { Node } from "@markdoc/markdoc";
import { Figure, ImagePair } from "./Figure";

const config = {
  tags: {
    Figure: {
      render: "Figure",
      selfClosing: true,
      attributes: {
        image: { type: String },
        caption: { type: String },
        size: { type: String },
        fit: { type: String },
        frame: { type: String },
      },
    },
    ImagePair: {
      render: "ImagePair",
      attributes: {},
    },
  },
};

const components = {
  Figure,
  ImagePair,
};

export function renderMarkdoc(node: Node) {
  const errors = Markdoc.validate(node, config);
  if (errors.length) {
    console.error(errors);
  }
  const renderable = Markdoc.transform(node, config);
  return Markdoc.renderers.react(renderable, React, { components });
}
