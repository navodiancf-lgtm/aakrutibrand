// Re-mounts on every navigation: the three brand bars sweep away as the new page arrives.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="page-sweep" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      {children}
    </>
  );
}
