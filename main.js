/*! jQuery v3.5.0 | (c) JS Foundation and other contributors | jquery.org/license */
// main.js
import $ from "jquery";
window.$ = $;
window.jQuery = $;

import "./src/style.scss"; // compiles your Sass
import "./script.js"; // imports jQuery itself: ES imports run before this file's own code, so window.$ isn't set yet
