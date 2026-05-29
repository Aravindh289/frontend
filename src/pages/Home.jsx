import { FaPlus, FaCheckCircle, FaTrash, FaEdit } from 'react-icons/fa';
import '../pagescss/home.css';
import { useState } from 'react';

function Home() {
    const [showAddEvent, setShowAddEvent] = useState(false);
    const [input, setInput] = useState("");
    const [events, setEvents] = useState([]);

    // for editing
    const [editId, setEditId] = useState(null);
    const [editText, setEditText] = useState("");

    function createcard() {
        if (input.trim() === "") return;

        const newEvent = {
            id: Date.now(),
            text: input,
            completed: false
        };

        setEvents([...events, newEvent]);
        setInput("");
        setShowAddEvent(false);
    }

    function toggleComplete(id) {
        setEvents(
            events.map(event =>
                event.id === id
                    ? { ...event, completed: !event.completed }
                    : event
            )
        );
    }

    function deleteEvent(id) {
        setEvents(events.filter(event => event.id !== id));
    }

    // START EDIT
    function startEdit(event) {
        setEditId(event.id);
        setEditText(event.text);
    }

    // SAVE EDIT
    function saveEdit(id) {
        setEvents(
            events.map(event =>
                event.id === id
                    ? { ...event, text: editText }
                    : event
            )
        );

        setEditId(null);
        setEditText("");
    }

    const sortedEvents = [
        ...events.filter(e => !e.completed),
        ...events.filter(e => e.completed)
    ];

    return (
        <>
            <h1>Todo App</h1>

            {/* + BUTTON */}
            <button
                onClick={() => setShowAddEvent(true)}
                className="add-button"
            >
                <FaPlus />
            </button>

            {/* INPUT AREA */}
            {showAddEvent && (
                <div className="input-row">
                    <input
                        type="text"
                        placeholder="Enter Event Name"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />

                    <button onClick={createcard} className="submit-button">
                        Add Event
                    </button>
                </div>
            )}

            {/* CARDS */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                {sortedEvents.map((event) => (
                    <div
                        key={event.id}
                        className="card"
                        style={{
                            width: "320px",
                            padding: "15px",
                            margin: "10px",
                            border: "1px solid #ccc",
                            borderRadius: "10px",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                        }}
                    >

                        {/* LEFT SIDE */}
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>

                            {/* ✔ Tick BEFORE text */}
                            <FaCheckCircle
                                onClick={() => toggleComplete(event.id)}
                                style={{
                                    cursor: "pointer",
                                    color: event.completed ? "black" : "gray"
                                }}
                            />

                            {/* TEXT / EDIT MODE */}
                            {editId === event.id ? (
                                <input
                                    value={editText}
                                    onChange={(e) => setEditText(e.target.value)}
                                />
                            ) : (
                                <span
                                    style={{
                                        textDecoration: event.completed ? "line-through" : "none"
                                    }}
                                >
                                    {event.text}
                                </span>
                            )}
                        </div>

                        {/* ACTION BUTTONS */}
                        <div style={{ display: "flex", gap: "10px" }}>

                            {/* EDIT */}
                            {editId === event.id ? (
                                <button onClick={() => saveEdit(event.id)}>
                                    Save
                                </button>
                            ) : (
                                <FaEdit
                                    onClick={() => startEdit(event)}
                                    style={{ cursor: "pointer", color: "grey" }}
                                />
                            )}

                            {/* DELETE */}
                            <FaTrash
                                onClick={() => deleteEvent(event.id)}
                                style={{ cursor: "pointer", color: "grey" }}
                            />
                        </div>

                    </div>
                ))}
            </div>
        </>
    );
}

export default Home;