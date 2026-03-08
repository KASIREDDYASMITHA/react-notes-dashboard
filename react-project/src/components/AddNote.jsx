import { useContext, useState, useRef, useEffect } from "react";
import { NotesContext } from "../context/NotesContext";

function AddNote() {
  const { notes, setNotes } = useContext(NotesContext);
  const [input, setInput] = useState("");

  const inputRef = useRef(null);

  // Focus input on load
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const addNote = () => {
    if (input.trim() === "") return;

    setNotes([...notes, input]);
    setInput("");
  };

  return (
    <div>
      <input
        ref={inputRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter note"
      />

      <button onClick={addNote}>Add Note</button>
    </div>
  );
}

export default AddNote;