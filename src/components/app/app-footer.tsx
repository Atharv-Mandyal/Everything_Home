export default function AppFooter() {
  return (
    <footer className="border-t">
      <div className="container mx-auto py-6">
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} EverythingHome. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
