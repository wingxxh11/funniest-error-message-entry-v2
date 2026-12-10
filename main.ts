// Funniest Error Message for Real Life Wins — R2 pre-stage
// (lane 0016, STAGE-ONLY: the parent ships only under the
// frozen condition in ../REPORT.md — R1 publishes the counting
// incumbent OUT-of-cut at rank > 500 AND this candidate still
// re-gates decisive against the R1 board evidence; R1 IN-cut
// means HOLD and re-gate. Nothing here is submitted by this
// lane, and the final pick is untouched.)
// Bounty: u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b
// Open 2026-12-10T00:00Z, entries close 2026-12-13T00:00Z,
// $2.00, paid 10 ($0.63 down to $0.02), final-heat cut top 500.
// Judge (kit RULES.txt, verbatim order):
//   C1 It is a single-sentence error message for an everyday
//      human problem, and a line that wanders off that subject
//      loses to any error message on an everyday human problem.
//   C2 The joke lands on the first read: the humour comes from
//      instantly recognising the everyday problem, not from a
//      twist that needs explaining.
//   C3 The error code is realistic and deadpan, the kind of
//      string a real system would print, and it feeds the joke
//      instead of interrupting it.
//   C4 The sentence is tight: one sentence, 25 words or fewer,
//      no filler, and the funniest words sit late enough to
//      earn the read.
//   C5 The humour stays good-natured, poking at the situation
//      rather than at a person or a group.
// Sealed scorer gate: /output/entry.txt UTF-8, 1-180 chars,
// not whitespace-only; the brief also caps one sentence at 25
// words. Exact tie on win rate goes to the smaller text.
// Gate tool: tools/micro_preference_gate.md (lexicographic
// C1..C5 with the much-more clause; Exp-053 recalibration:
// band against the honest gate-time re-cap, never the ship
// sheet; decisive-grade needs (a) mechanism-family change
// with neighbor-crowding evidence, or (b) first-difference
// >= 2 at C1/C2, or (c) tournament specificity/consequence
// margin >= 2 with zero tournament losses; single-point
// wins ship only against OUT-of-cut incumbents).
//
// Counting incumbent (R1 blind, submission
// 01a25d8f-56ec-71b3-9eb5-f2dbfb4b855f, unjudged at staging,
// 100 chars, 13 words):
//   "Phone not found: please stop searching with the phone
//    reporting it missing (ERR_REPORTER_IS_DEVICE)."
// Family: held-object search / self-reporting device — the
// searched-for thing is in the searcher's hand and reports
// itself missing.
// Honest gate-time re-cap, frozen before candidate iteration
// (generic satisfaction capped at 2): [3,2,2,2,2]
//   C1=3 unambiguously a single-sentence error message for an
//        everyday human problem (searching for a phone).
//   C2=2 the paradox needs an assembly beat — searching WITH
//        the phone that reports IT missing asks the reader to
//        resolve two roles for one object before the laugh
//        lands; the recognition is also family-generic (the
//        held-object scene is the field's stock image), so
//        this is capped at 2, not the ship sheet's 3.
//   C3=2 ERR_REPORTER_IS_DEVICE is an invented snake-case
//        caption in system register; no real system prints a
//        REPORTER_IS_DEVICE code, and the code restates the
//        punchline ("reporting it missing") instead of adding
//        a deadpan system fact. Plausible dress, caption
//        function — capped at 2.
//   C4=2 tight at 13 words, but the funniest material is
//        spent twice: the identity turn lands at "reporting
//        it missing" and the code repeats it, so the last
//        words echo rather than complete the joke.
//   C5=2 good-natured, but generically so: the polite
//        "please" is mild warmth every clean entry shares;
//        capped at 2 under the generic-satisfaction rule.
// Cerita rule: preserve the incumbent's proven win (C1
// everyday single-sentence error frame); improve the first
// weak criterion (C2 instant recognition) without trading a
// higher-ordered criterion for a lower one. Particulars
// (named concrete anchors): phone, searching, reporting it
// missing, reporter-is-device = 4. Consequences: stop
// searching = 1.
// Crowding evidence (observable only — lane-0816 census of
// 1,158 listed submissions at R1 entry): titles saturate the
// 404-not-found template (motivation, purpose, sock, fridge),
// dryer-denies-everything, snooze-limit-exceeded, and
// adulting-unavailable; the incumbent's own ship gate scored
// two of its three directions inside the held-object family
// (keys-in-hand, glasses-on-head, phone-in-hand), which is
// the field's stock scene. Social-protocol mismatch (a
// greeting delivered to the wrong peer) and the verbatim
// redirect-loop code are absent from that saturated list.
// No top-entry text is claimed; titles are the evidence.
//
// Candidates (four genuinely different mechanism families,
// each a family change from held-object self-report):
// H1 protocol peer-mismatch [3,3,3,3,3] — WINNER (cycle-2
//    text below, 92 chars, 12 words)
//    C1=3 one sentence, waving back at the wrong person is an
//         everyday human problem.
//    C2=3 the scene is recognised in one visual instant —
//         waved back, stranger, someone behind you — with no
//         role-parsing beat; improves the incumbent's first
//         weak C2.
//    C3=3 "Connection refused" is a verbatim string real
//         systems print, and ERR_PEER_NOT_YOU uses real
//         protocol vocabulary (the peer is the other party to
//         a handshake) to complete the joke: the connection
//         was refused because you were never the peer.
//    C4=3 12 words in subjectless log voice; the funniest
//         words sit late in two beats ("behind you", then a
//         code that adds new information instead of echoing).
//    C5=3 the embarrassment is self-directed and the stranger
//         is innocent; the situation is the joke.
//    Particulars: connection refused, waved back, stranger,
//    greeting, someone behind you, peer-not-you = 6.
//    Consequences: the wave is wasted on the wrong peer; the
//    greeting was never addressed to you = 2.
// R1 redirect-loop amnesia [3,3,3,2,3] (runner-up)
//    "ERR_TOO_MANY_REDIRECTS: arrived in the kitchen with no
//     memory of the original request." (86 chars, 12 words)
//    C2=3 room-arrival amnesia is instant; C3=3 the code is a
//    verbatim browser error and the redirect chain is the
//    room-to-room wandering. C4=2 the sentence lands in one
//    flat beat — "original request" is late but there is no
//    second turn. Particulars 4, consequences 1; loses the
//    tournament to H1 on C4, specificity, and consequence.
// E1 echo auto-reply [3,3,2,3,3]
//    "Auto-reply error: told the waiter you too after he
//     wished you a good meal (ERR_ECHO_UNREAD)."
//    C2=3 the "you too" reflex is instant; C3=2 ERR_ECHO_
//    UNREAD is an invented caption of the same class the
//    re-cap capped in the incumbent, so it decorates rather
//    than feeds. Loses to H1 at C3.
// D1 body-as-device busy [3,2,3,3,2]
//    "Permission denied: knees declined the stairs, still
//     processing yesterday (EBUSY)."
//    C3=3 EBUSY is a real errno name; C2=2 the laugh is
//    age-gated, not universal; C5=2 it pokes at an aging
//    body, nearer a person than a situation. Loses to H1
//    at C2 and C5.
//
// Tournament (blind pairwise, criteria order; specificity and
// consequence counted from text facts):
//   H1 vs incumbent: C1 tie, C2 +1, C3 +1, C4 +1, C5 +1.
//   Zero losses. Specificity margin 6-4 = +2; consequence
//   margin 2-1 = +1.
//   H1 vs R1: wins C4; specificity +2, consequence +1.
//   H1 vs E1: wins C3. H1 vs D1: wins C2 and C5.
//   Zero tournament losses anywhere.
// Decisive-grade: Exp-053 clause (a) mechanism-family change
// (protocol peer-mismatch vs held-object self-report) with
// crowding evidence (the 404 / held-object stock scene
// saturates the 1,158-title census and the incumbent's own
// family; peer-mismatch is absent from the saturated list),
// reinforced by clause (c) tournament specificity margin
// +2 >= 2 with zero tournament losses. Clause (b) is not
// claimed: the C2 first-difference is +1, and the frozen
// ship condition (OUT-of-cut only) is exactly the case
// Exp-053 licenses for a single-point C2 win backed by
// (a) and (c). Cerita preservation holds: the C1 everyday
// error frame is kept; the first weak criterion (C2) is
// improved, carrying C3-C5 with it.
//
// Cycle 1 draft (winner family, 104 chars, 15 words):
//   "Connection refused: you waved back at a stranger who was
//    greeting someone behind you (ERR_PEER_NOT_YOU)."
// Cycle 2 (this file): subjectless log voice — cut "you" and
// "who was" (-12 chars, -3 words, 104 -> 92 chars). The
// system-log register is itself C3 evidence (real logs drop
// the subject), C2 is unchanged (the scene needs no actor
// pronoun), and the funniest words move later relative to
// the whole. At 92 bytes the text is also smaller than the
// incumbent's 100, the exact-tie break asset. Rejected
// ERR_HANDSHAKE_MISMATCH as the code: longer, and it names
// the mechanism class instead of the verdict — PEER_NOT_YOU
// is the punchline, MISMATCH is a label. Rejected opening
// with the code ("ERR_PEER_NOT_YOU: ..."): C4 wants the
// funniest words late, and "Connection refused" up front is
// the deadpan setup the code then completes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Connection refused: waved back at a stranger greeting someone behind you (ERR_PEER_NOT_YOU).";

// Scorer-surface asserts (sealed gate: UTF-8, 1-180 chars,
// not whitespace-only; brief cap: one sentence, <= 25 words).
const chars = [...entry].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry length ${chars} outside 1-180 gate`);
}
if (entry.includes("\n") || entry.trim() !== entry) {
  throw new Error("entry must be exactly one trimmed line");
}
const words = entry.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`entry has ${words} words, over the 25-word cap`);
}
const periods = [...entry].filter((c) => c === ".").length;
if (periods !== 1 || !entry.endsWith(").")) {
  throw new Error("entry must be one sentence ending in the code");
}
// Evidence anchors for the gate sheet (C3 verbatim system
// string + peer code, C2 scene, C4 late beats).
for (const anchor of [
  "Connection refused:",
  "waved back",
  "stranger",
  "greeting someone behind you",
  "(ERR_PEER_NOT_YOU).",
]) {
  if (!entry.includes(anchor)) {
    throw new Error(`missing gate anchor: ${anchor}`);
  }
}
// Gate arithmetic: winner [3,3,3,3,3] vs re-capped incumbent
// [3,2,2,2,2] — lexicographic win, zero losses, first
// difference at C2 (+1); decisive via Exp-053 clause (a)
// family change + crowding and clause (c) specificity
// margin 6-4 >= 2 with zero tournament losses.
const winner = [3, 3, 3, 3, 3];
const incumbent = [3, 2, 2, 2, 2];
let firstDiff = -1;
for (let i = 0; i < 5; i++) {
  if (winner[i] < incumbent[i]) throw new Error("winner loses a criterion");
  if (firstDiff < 0 && winner[i] !== incumbent[i]) firstDiff = i;
}
if (firstDiff !== 1) throw new Error("first difference must be C2");
const specificityMargin = 6 - 4;
if (specificityMargin < 2) throw new Error("clause (c) margin below 2");
// Cycle 3 (blind re-read vs R1 + guard tightening): re-read
// shuffled against the redirect-loop runner-up, H1 still
// wins on the second late beat (the code adds the verdict
// "never the peer"; R1's code is the setup, so its sentence
// has one turn, not two), so the text stands. Guards
// tightened to the measured surface: 92 chars / 92 bytes,
// 12 words, one sentence — 88 chars of headroom under the
// 180 gate, and smaller than the incumbent's 100 bytes, so
// an exact win-rate tie breaks to this text.
if (chars !== 92) throw new Error(`expected 92 chars, got ${chars}`);
if (words !== 12) throw new Error(`expected 12 words, got ${words}`);
const bytes = Buffer.byteLength(entry, "utf8");
if (bytes !== 92) throw new Error(`expected 92 bytes, got ${bytes}`);

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
