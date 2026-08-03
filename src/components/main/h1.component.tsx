/**
 * Page heading. The amber rule on the left is the same "you are here"
 * marker the navigation and the status bar use.
 */
const H1 = ({ text }: { text: string }) => (
  <h1 className="paint mb-8 border-l-2 border-amber pl-3 font-mono text-2xl font-bold leading-tight tracking-tight text-fg md:text-3xl">
    {text}
  </h1>
);

export { H1 };
