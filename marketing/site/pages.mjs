// Every page, in sitemap order. Each file in p/ holds one family of pages: the
// words, the pictures and the styles only that family uses.
import * as home from './p/home.mjs';
import * as acquire from './p/acquire.mjs';
import * as sell from './p/sell.mjs';
import * as write from './p/write.mjs';
import * as manage from './p/manage.mjs';
import * as grow from './p/grow.mjs';
import * as whole from './p/whole.mjs';
const files = [home, acquire, sell, write, manage, grow, whole];
export const pages = files.flatMap((f) => f.pages || [f.default]);
export const sheets = Object.fromEntries(files.map((f) => [(f.pages || [f.default])[0].css, f.css]));
