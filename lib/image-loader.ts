/** Where next/image finds a photo at a given width: the copies made by scripts/pictures.mjs. */
export default function loader({ src, width }: { src: string; width: number }): string {
  return `/_img/${width}/${src.replace(/^\/assets\//, "")}.webp`;
}
