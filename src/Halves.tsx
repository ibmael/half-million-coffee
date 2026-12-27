import { useState, type CSSProperties } from 'react';

interface Props { photo: string; alt: string; focus?: string }

/**
 * The page's signature: a photo is always made of two halves. When it changes, one half
 * drops in from above, the other rises from below, and they meet over the old photo.
 */
export function Halves({ photo, alt, focus = '50% 50%' }: Props) {
  const [shown, setShown] = useState({ now: { photo, focus }, before: null as null | { photo: string; focus: string } });
  if (shown.now.photo !== photo) setShown({ now: { photo, focus }, before: shown.now });

  const at = (position: string) => ({ objectPosition: position }) as CSSProperties;
  return (
    <div className="halves">
      {shown.before && <img src={shown.before.photo} alt="" style={at(shown.before.focus)} />}
      <div className={shown.before ? 'halves-new is-joining' : 'halves-new'} key={photo}>
        <img className="half half-a" src={photo} alt={alt} style={at(focus)} />
        <img className="half half-b" src={photo} alt="" style={at(focus)} />
      </div>
    </div>
  );
}
