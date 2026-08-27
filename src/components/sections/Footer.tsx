export const Footer = () => {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-dim text-sm">
            © {new Date().getFullYear()} Emmanuel Gita
          </p>
          <p className="eyebrow-dim">
            Lagos, Nigeria · Open to remote work worldwide
          </p>
        </div>
      </div>
    </footer>
  );
};
