// Keep the natural flex basis so wrapping and item order stay content-driven;
// grow only distributes each row's leftover width across its existing chips.
const Skillbox = ({ text }: { text: string }) => (
  <span className="grow rounded border border-gray-300 bg-gray-200 px-2 py-0.5 text-center">
    {text}
  </span>
);

export default Skillbox;
