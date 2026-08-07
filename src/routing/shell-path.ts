/**
 * `/career/cv/ai-engineer` reads as a shell path:
 * `~/career/cv/ai-engineer`. The status bar prints every location this way, so
 * anything else that shows a path — the 404, the error page, the path list on
 * both — has to use the same spelling.
 */
export const toShellPath = (pathname: string) => {
  if (pathname === "/") return "~";
  return "~" + pathname.toLowerCase();
};
