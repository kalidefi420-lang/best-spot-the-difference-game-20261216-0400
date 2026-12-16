// Twelve time tricks: every difference is ten minutes passing, named in a sentence.
import * as ticked from '../tricks/ticked-the-one-clock-anchor.js';
import * as melted from '../tricks/melted-the-ice-gave-up.js';
import * as bloomed from '../tricks/bloomed-the-bud-opened.js';
import * as eaten from '../tricks/eaten-the-cookies-are-gone.js';
import * as lit from '../tricks/lit-the-lamp-switched-on.js';
import * as arrived from '../tricks/arrived-a-globe-appeared.js';
import * as left from '../tricks/left-the-cat-walked-away.js';
import * as grew from '../tricks/grew-the-sprout-shot-up.js';
import * as opened from '../tricks/opened-the-lid-came-off.js';
import * as filled from '../tricks/filled-the-jar-filled-up.js';
import * as hatched from '../tricks/hatched-the-egg-cracked.js';
import * as rang from '../tricks/rang-the-bell-swung.js';
export const TRICKS_12 = [ticked,melted,bloomed,eaten,lit,arrived,left,grew,opened,filled,hatched,rang];
export const trickById = id => TRICKS_12.find(t => t.trick.id === id);
