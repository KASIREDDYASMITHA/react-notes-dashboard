import { useContext, useState, useMemo } from "react";
import { NotesContext } from "../context/NotesContext";

function NotesList() {
  const { notes } = useContext(NotesContext);

  const [selected, setSelected] = useState(null);

  const totalNotes = useMemo(() => {
    return notes.length;
  }, [notes]);

  return (
    <div>
      <h3>Total Notes: {totalNotes}</h3>

      <ul>
        {notes.map((note, index) => (
          <li
            key={index}
            onClick={() => setSelected(index)}
            style={{
              backgroundColor: selected === index ? "yellow" : "transparent",
              cursor: "pointer",
            }}
          >
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NotesList;