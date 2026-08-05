import "./contacts.css";

/**
 * Ambient background for the contacts flow: envelopes drawn in box characters,
 * rising slowly out of the bottom of the viewport the way lines scroll off the
 * top of a `tail -f`. It is the page's subject — mail in transit — rendered in
 * the only material this site is made of, character cells.
 *
 * Deliberately unclever: no canvas, no JS, no randomness. The field is a fixed
 * table of positions, so the server and the client agree on the markup and the
 * whole thing costs one composited transform per envelope.
 */

/*
  Nine columns wide, five rows tall — small enough to read as texture, big
  enough that the flap is still a flap.

  Pure ASCII, and it has to stay that way. JetBrains Mono is loaded with
  `subsets: ["latin"]` (src/app/layout.tsx), and that unicode-range ends long
  before the box-drawing block at U+2500 — so `┌ ─ │ ╲` are not in the font
  at all. Each one falls back to a different system face with a different
  advance width, the rows stop lining up, and the envelope comes apart. Every
  character below is in the latin range, so all forty-five cells come from one
  font and the grid holds.
*/
const ENVELOPE = [
  "+-------+",
  "|\\     /|",
  "| \\   / |",
  "|  \\ /  |",
  "+-------+",
].join("\n");

/**
 * One row per envelope: where it sits, how big it reads, how long it takes to
 * cross, how far into that crossing it starts, and where it comes to rest when
 * the reader has asked for no motion. Sizes and durations are paired — the
 * larger an envelope is, the nearer it reads, so the faster it crosses.
 */
const field: {
  x: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  rest: string;
}[] = [
  { x: "3%", size: 13, duration: 38, delay: -4, opacity: 0.9, rest: "18vh" },
  { x: "11%", size: 9, duration: 61, delay: -33, opacity: 0.55, rest: "64vh" },
  { x: "19%", size: 11, duration: 47, delay: -21, opacity: 0.7, rest: "36vh" },
  { x: "27%", size: 8, duration: 68, delay: -9, opacity: 0.45, rest: "77vh" },
  { x: "38%", size: 12, duration: 43, delay: -29, opacity: 0.8, rest: "8vh" },
  { x: "46%", size: 9, duration: 57, delay: -14, opacity: 0.5, rest: "52vh" },
  { x: "57%", size: 14, duration: 35, delay: -25, opacity: 0.95, rest: "29vh" },
  { x: "66%", size: 10, duration: 52, delay: -6, opacity: 0.6, rest: "70vh" },
  { x: "74%", size: 8, duration: 66, delay: -41, opacity: 0.45, rest: "44vh" },
  { x: "83%", size: 12, duration: 45, delay: -17, opacity: 0.75, rest: "13vh" },
  { x: "91%", size: 10, duration: 55, delay: -37, opacity: 0.6, rest: "59vh" },
];

const MailDrift = () => (
  <div className="mail-drift" aria-hidden="true">
    {field.map((envelope) => (
      <pre
        key={envelope.x}
        style={
          {
            "--x": envelope.x,
            "--s": `${envelope.size}px`,
            "--d": `${envelope.duration}s`,
            "--delay": `${envelope.delay}s`,
            "--o": envelope.opacity,
            "--rest": envelope.rest,
          } as React.CSSProperties
        }
      >
        {ENVELOPE}
      </pre>
    ))}
  </div>
);

export default MailDrift;
