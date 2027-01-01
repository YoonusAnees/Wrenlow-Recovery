export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="
        fixed left-4 top-4 z-50
        -translate-y-[200%]
        rounded-md
        bg-accent
        px-4 py-3
        font-semibold
        text-on-accent
        focus:translate-y-0
        focus:outline-2
        focus:outline-offset-2
        focus:outline-primary
      "
    >
      Skip to main content
    </a>
  );
}
