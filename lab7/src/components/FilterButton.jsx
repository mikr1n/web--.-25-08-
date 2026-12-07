function FilterButton({ name, isPressed, setFilter }) {
  return (
    <button
      type="button"
      className={`filter-button ${isPressed ? "is-selected" : ""}`}
      aria-pressed={isPressed}
      onClick={setFilter}
    >
      {name}
    </button>
  );
}

export default FilterButton;
