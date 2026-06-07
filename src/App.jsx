import { useState } from 'react'
import './App.css'




function List({ item, onToggle, onDelete, onEdit }) {
  return (
    <div className="pl-2 pr-2">
      <div className="p-2 bg-white flex justify-between border-2 border-black rounded-2xl">
        <div className="flex flex-row gap-2">
          <input className="" type="checkbox" onClick={onToggle} checked={item.completed}></input>
          <p className={`text-black text-3xl cursor-pointer ${item.completed ? "line-through" : ""
            }`}
          >
            {item.text}
          </p>
        </div>

        <div className="flex gap-4">
          <button onClick={onEdit}>
            &#9998;
          </button>
          <button
            onClick={onDelete}
            className="text-black text-2xl font-bold cursor-pointer"
          >
            X
          </button>
        </div>

      </div>
    </div>
  );
}


function App() {
  const [input, setInput] = useState("");
  const [items, setItems] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editText, setEditText] = useState("");

  const completed = items.filter(item => item.completed).length;
  const pending = items.length - completed;

  function startEditing(index) {
    setEditingIndex(index);
    setEditText(items[index].text);
  }

  function saveEdit() {
    setItems(
      items.map((item, index) =>
        index === editingIndex
          ? { ...item, text: editText }
          : item
      )
    )

    setEditingIndex(null);
    setEditText("");
  };

  function newElement() {
    if (input.trim() === "") return;

    setItems([...items,
    {
      text: input,
      completed: false,
    },
    ]);

    setInput("");
  }

 

  function toggleItem(index) {



    let newItems = items.map((item, i) =>
        i === index
          ? { ...item, completed: !item.completed }
          : item
      )

    

    setItems(
      newItems
    );
  }

  function deleteItem(index) {
    setItems(items.filter((_, i) => i !== index));
  }

  function clearCompleted() {
    setItems(items.filter(item => !item.completed));
  }

  return (
    <>
      <section className="bg-white p-6 flex flex-col gap-2">
        <h1 className="text-2xl text-left text-black">My To Do List</h1>
        <div className="flex flex-row gap-8">
          <p className="text-black">
            Total task: {items.length}
          </p>
          <p className="text-black">
            Completed: {completed}
          </p>
          <p className="text-black">
            Pending: {pending}
          </p>
          <button onClick={clearCompleted} className="bg-white border rounded-lg border-solid border-black text-black text-center content-center cursor-pointer pl-2 pr-2">
            Clear Completed
          </button>
        </div>

        <div className="grid grid-cols-[8fr_1fr] h-10 gap-2">
          <input className="bg-white w-full pl-3 border-b-2"
            type="text"
            placeholder="Your title..."
            name=""
            id="topic"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                newElement();
              }
            }} />
          <span onClick={newElement} className="w-10 bg-black border-black border-2 rounded-2xl text-white text-2xl text-center align-middle cursor-pointer">+</span>
        </div>
      </section>

      <section className="flex flex-col gap-2 pl-2 pr-2">
        {items.map((item, index) => (
          editingIndex === index ? (
            <div key={index} className="p-4 bg-white flex flex-row border-2 border-black rounded-2xl">
              <input className="text-black text-2xl flex-8"
                value={editText}
                onChange={(e) => setEditText(e.target.value)} />

              <button className="text-black flex-1 border-black border-2 rounded-2xl" onClick={saveEdit}>
                Save
              </button>
            </div>
          ) : (
            <List key={index}
              item={item}
              onToggle={() => toggleItem(index)}
              onDelete={() => deleteItem(index)}
              onEdit={() => startEditing(index)} />

          )

        ))}

      </section>


    </>
  )
}



export default App

