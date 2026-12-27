/** Heading whose lines rise into place; the marked line gets a brush of the accent colour. */
export function Lines({ lines, marked }: { lines: string[]; marked?: number }) {
  return lines.map((line, i) => (
    <span className="line" key={i}><span>{i === marked ? <mark>{line}</mark> : line}</span>{' '}</span>
  ));
}
