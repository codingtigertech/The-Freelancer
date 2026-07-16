export default function FooterBottom() {
  return (
    <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-primary/10 pt-8 text-sm text-muted md:flex-row">
      <p>© {new Date().getFullYear()} Educated Labour. All rights reserved.</p>

      <p>
        Designed & Developed by{" "}
        <span className="font-medium text-primary">Coding Tiger</span>
      </p>
    </div>
  );
}
