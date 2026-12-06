const BurgerMenu = ({ isOpen, setIsOpen }) => {
  return (
    <button
      type="button"
      onClick={() => setIsOpen(!isOpen)}
      className="flex flex-col justify-between w-9 h-7 cursor-pointer bg-primary border-2 border-primary p-1 rounded"
    >
      <span
        className={`h-0.75 bg-bg-primary w-6 rounded transition ${isOpen ? "rotate-45 translate-y-2" : ""}`}
      />
      <span
        className={`h-0.75 bg-bg-primary w-6 rounded transition ${isOpen ? "opacity-0" : ""}`}
      />
      <span
        className={`h-0.75 bg-bg-primary w-6 rounded transition ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
      />
    </button>
  );
};

export default BurgerMenu;
