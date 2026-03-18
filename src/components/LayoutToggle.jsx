export default function LayoutToggle({ layout, setLayout }) {
  return (
    <div className="toggle">
      <button onClick={() => setLayout("grid")}>Grid</button>
      <button onClick={() => setLayout("list")}>List</button>
    </div>
  );
}