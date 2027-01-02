// The stylesheet, with the engraved borders computed in.
import { band } from './engrave.mjs';
export default `
:root{--d9:#03201A;--d8:#062C24;--d7:#0C3A2F;--d6:#16493C;--green:#0B5A47;--leaf:#1C7E64;--mint:#A9C6B8;--paper:#F1F2EC;--paper2:#E5E9DF;--white:#FCFDFA;--ink:#0A1F19;--slate:#4A5B53;--line:#CDD3C8;--dline:#1D4D40;--brass:#8A6224;--gold:#DDB775;--red:#D43E1A;--band:${band('#0B5A47')};--bandg:${band('#DDB775')};--pad:56px;--sec:136px}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scroll-padding-top:88px;-webkit-text-size-adjust:100%}
body{font:400 18px/1.55 "Mona Sans","Helvetica Neue",Arial,sans-serif;color:var(--ink);background:var(--paper);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;overflow-x:clip}
img,svg,video,canvas{display:block;max-width:100%}ul,ol{list-style:none}button,input,select,textarea{font:inherit;color:inherit}
h1,h2,h3{font-weight:560;letter-spacing:-.032em;line-height:1.02;font-stretch:110%;text-wrap:balance}
h1{font-size:clamp(42px,5.5vw,84px)}h2{font-size:clamp(34px,4vw,62px)}h3{font-size:24px;letter-spacing:-.018em;line-height:1.2;font-stretch:104%}
p{text-wrap:pretty}.lead{font-size:clamp(18px,1.5vw,21.5px);line-height:1.5;color:var(--slate);max-width:33em}
.w{max-width:1440px;margin:0 auto;padding:0 var(--pad);width:100%}
section{position:relative;padding:var(--sec) 0}
.dk{background:var(--d9);color:var(--paper)}.dk .lead{color:var(--mint)}.wh{background:var(--white)}.p2{background:var(--paper2)}
.btn{display:inline-block;background:var(--red);color:#fff;font-weight:600;font-size:17px;line-height:22px;padding:16px 26px;border:0;border-radius:2px;text-decoration:none;cursor:pointer;transition:background .15s}
.btn:hover{background:#B53212}.btn.line{background:none;box-shadow:inset 0 0 0 1.5px currentColor;color:inherit}.btn.line:hover{background:rgba(128,150,140,.18)}
.acts{display:flex;flex-wrap:wrap;gap:14px 22px;align-items:center;margin-top:34px}
.tel{color:inherit;font-weight:600;font-size:19px;text-underline-offset:5px;text-decoration-thickness:1px}
.more{display:inline-block;color:var(--green);font-weight:600;font-size:17px;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:6px;padding:4px 0}.more:hover{text-decoration-thickness:3px}.dk .more{color:var(--gold)}
:focus-visible{outline:3px solid var(--leaf);outline-offset:3px}.dk :focus-visible{outline-color:var(--gold)}
.note{font-size:14px;line-height:1.5;color:var(--slate);margin-top:18px;max-width:66em}.dk .note{color:#93B0A3}
.carrier{height:30px;width:auto;max-width:130px;object-fit:contain;mix-blend-mode:multiply}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.seal{color:var(--gold);transform-origin:50% 50%}
/* A record: paper, an engraved edge and a serial number. */
.paper{background:var(--white);color:var(--ink);position:relative;box-shadow:0 1px 0 #fff inset,0 30px 70px -18px rgba(1,20,15,.5)}
.scr{margin:0}.scr img{display:block;width:100%;height:auto}.scr figcaption{font-size:14.5px;color:var(--slate);margin-top:14px}.dk .scr figcaption{color:var(--mint)}
.sh-t{display:grid;grid-template-columns:7fr 5fr;gap:24px 72px;align-items:end;margin-bottom:56px}.sh-t .lead{color:var(--slate)}.dk .sh-t .lead{color:#C5DBD1}.shown{overflow:hidden}
@media(min-width:1000px){.shown.side .w{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:72px;align-items:center}.shown.side .sh-t{display:block;margin:0}.shown.side .sh-t h2{font-size:clamp(34px,3.5vw,54px)}.shown.side .lead{margin-top:24px}.shown.side .scr{margin-right:calc(-1*max(var(--pad),50vw - 664px))}}
@media(max-width:900px){.sh-t{grid-template-columns:1fr;margin-bottom:32px}.scr .paper{margin:0 -20px}}
.paper:before{content:"";display:block;height:14px;background:var(--band) 0 0/42px 14px repeat-x;margin:0;border-bottom:1px solid var(--green)}
.sn{color:var(--red);font-weight:600;letter-spacing:.04em}
/* Hand-off to other products */
.next{padding:0;border-top:1px solid var(--line)}.next .w{display:flex;align-items:stretch;gap:0}.next h2{font-size:22px;letter-spacing:-.015em;flex:0 0 210px;align-self:center;padding-right:24px}.next ul{flex:1;display:flex}
.next li{flex:1;border-left:1px solid var(--line)}.next a{display:block;height:100%;padding:30px 28px;color:inherit;text-decoration:none}.next b{display:block;font-size:25px;font-weight:580;letter-spacing:-.025em}.next span{color:var(--slate)}.next a:hover{background:var(--green);color:#fff}.next a:hover span{color:#CFE5DB}
/* The ask */
.gr{background:var(--green)}.gr .lead{color:#D3E7DE}.au{background:var(--gold)}.au .lead{color:#33290f}.e-art{width:100%}.e-slip{font-size:20px;max-width:470px;margin-left:auto}.e-slip p{display:flex;justify-content:space-between;gap:20px;padding:17px 28px;border-bottom:1px solid var(--line)}.e-slip .e-t{font-size:25px;font-weight:580;letter-spacing:-.025em}.e-slip span{color:var(--slate)}.e-slip b{font-weight:600;text-align:right}.e-slip .e-l{background:var(--ink);border:0;font-size:25px;letter-spacing:-.02em;padding:24px 28px}.e-slip .e-l span,.e-slip .e-l b{color:#fff}.e-say blockquote{font-size:clamp(34px,3.9vw,60px);line-height:1.06;letter-spacing:-.04em;font-weight:540;font-stretch:108%;color:#F0D5A4;border-left:4px solid currentColor;padding-left:32px}.e-say u{text-decoration-thickness:3px;text-underline-offset:9px}.au .e-say blockquote,.p2 .e-say blockquote{color:var(--green)}.e-say figcaption{padding:20px 0 0 36px;opacity:.85}.e-num b{display:block;font-size:clamp(96px,11.6vw,178px);line-height:.86;letter-spacing:-.075em;font-weight:540;font-stretch:112%;color:#F0D5A4}.au .e-num b{color:var(--ink)}.e-num span{display:block;font-size:21px;font-weight:560;margin-top:26px}.e-blk{display:grid;grid-template-columns:repeat(var(--c),1fr);gap:5px}.e-blk i{aspect-ratio:1.25;background:var(--d6)}.e-key{display:flex;flex-wrap:wrap;gap:8px 22px;margin-top:18px}.e-key span{display:flex;align-items:center;gap:9px}.e-key i{width:16px;height:16px;background:var(--d6)}.e-blk .a,.e-key .a{background:var(--gold)}.e-blk .b,.e-key .b{background:var(--leaf)}.e-blk .c,.e-key .c{background:var(--red)}.e-blk .d,.e-key .d{background:#C9D9CD}.e-blk .e,.e-key .e{background:none;border:3px dashed #F0D5A4}.au .e-blk .d,.au .e-key .d{background:var(--green)}.au .e-blk .f,.au .e-key .f{background:#EBD3A6}
.ask{overflow:hidden;padding:104px 0}.ask .w{display:grid;grid-template-columns:7fr 5fr;gap:40px 72px;align-items:center;position:relative}.ask h2{font-size:clamp(38px,5vw,76px)}.ask .lead{margin:24px 0 28px;max-width:32em}.ask .seal{width:min(480px,100%);justify-self:end;opacity:.75}
.film-box{margin:auto;width:min(1280px,94vw);max-width:none;max-height:none;background:none;border:0;overflow:visible;padding:0}.film-box::backdrop{background:rgba(2,18,14,.93)}.film-box video{width:100%;height:auto;max-height:84vh;background:#000}.film-x{display:block;margin:12px 0 0 auto;border:1.5px solid #fff;background:none;color:#fff;font-weight:600;padding:10px 20px;cursor:pointer}.film-err{color:#fff;padding:12px 0}
/* Questions */
.faq .w{display:grid;grid-template-columns:5fr 7fr;gap:40px 64px}.faq h2{font-size:clamp(30px,3vw,44px)}.faq details{border-top:1px solid var(--line)}.faq details:last-child{border-bottom:1px solid var(--line)}.faq summary{cursor:pointer;list-style:none;padding:21px 44px 21px 0;font-size:20px;font-weight:560;position:relative}.faq summary::-webkit-details-marker{display:none}.faq summary:after{content:"+";position:absolute;right:6px;top:16px;font-size:28px;font-weight:300;color:var(--green)}.faq details[open] summary:after{content:"\\2013"}.faq details p{padding:0 60px 26px 0;color:var(--slate);max-width:40em}
@media(max-width:900px){:root{--pad:20px;--sec:80px}body{font-size:17px}.ask .w,.faq .w{grid-template-columns:1fr}.next .w{display:block;padding-top:28px;padding-bottom:12px}.next h2{padding:0 0 12px}.next ul{display:block}.next li{border:0;border-top:1px solid var(--line)}.next a{padding:16px 0}.next b{font-size:21px}.ask{padding:72px 0}.ask .seal{display:none}.ask .e-blk{gap:3px}.ask .e-blk i{aspect-ratio:2}.ask .e-slip{margin:0}.e-say blockquote{padding-left:20px}.e-say figcaption{padding-left:24px}.acts .btn{flex:1 1 auto;text-align:center}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*:before,*:after{animation:none!important;transition:none!important}}
`;
