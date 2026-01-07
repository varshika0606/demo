export default function ThemeToggle() {
  const toggleTheme = () => {
    document.body.classList.toggle("dark");
  };

  return (
    <div style={{ padding: "10px" }}>
      <button onClick={toggleTheme}>Toggle Dark/Light Mode</button>
    </div>
  );
}
