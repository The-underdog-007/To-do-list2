import React, { useState, useEffect, useRef } from 'react'

function App() {
  const [todos, setTodos] = useState([])
  const [completed, setCompleted] = useState([])
  const [input, setInput] = useState('')
  const [editingId, setEditingId] = useState(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (editingId === null) {
      inputRef.current?.focus()
    }
  }, [todos])

  function addTodo() {
    setTodos([...todos, { text: input.trim(), checked: false, id: Date.now() }])
    setInput('')
  }

  function removeTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  function removeCompleted1(index) {
    setTodos([...todos, { ...completed[index], checked: false }])
    setCompleted(completed.filter((_, i) => i !== index))
  }

  function completeTodo(index) {
    setCompleted([...completed, { ...todos[index], checked: true }])
    setTodos(todos.filter((_, i) => i !== index))
  }

  function removeCompleted(index) {
    setCompleted(completed.filter((_, i) => i !== index))
  }

  function editItem(id, newText, setter) {
    setter(prev => prev.map((t) => t.id === id ? { ...t, text: newText } : t))
  }

  function stopEditing() {
    setEditingId(null)
  }

  function handleKey(e) {
    if (e.key === 'Enter') addTodo()
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh', paddingTop: '100px' }}>
      <div style={{
        backgroundColor: 'lightblue',
        border: '1px solid black',
        padding: '10px',
        width: '400px',
        boxSizing: 'border-box',
      }}>
        <h1 style={{ fontSize: '35px', margin: '0 0 10px 0', textAlign: 'center' }}>To-do list</h1>

        <div style={{ border: '1px solid black', padding: '10px', boxSizing: 'border-box', width: '100%' }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 8px 0' }}>
            {todos.map((todo, index) => (
              <li key={todo.id} style={{ display: 'flex', alignItems: 'center', gap: '5px', margin: '6px 0', wordBreak: 'break-word' }}>
                <input type="checkbox" checked={todo.checked} style={{ flexShrink: 0 }} onChange={() => completeTodo(index)} />
                {editingId === todo.id ? (
                  <input
                    autoFocus
                    value={todo.text}
                    onChange={(e) => editItem(todo.id, e.target.value, setTodos)}
                    onBlur={stopEditing}
                    onKeyDown={(e) => { if (e.key === 'Enter') stopEditing() }}
                    style={{ flex: 1 }}
                  />
                ) : (
                  <button onClick={() => setEditingId(todo.id)} style={{ flex: 1, textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontSize: '15px', fontFamily: 'inherit', margin: 0 }}>{todo.text}</button>
                )}
                <span onClick={() => removeTodo(todo.id)} style={{ cursor: 'pointer', color: 'red', flexShrink: 0 }}>X</span>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', gap: '6px' }}>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Add a task..."
              style={{ flex: 1 }}
            />
            <button onClick={addTodo}>Add</button>
          </div>
        </div>
      </div>

      {completed.length > 0 && (
        <div style={{
          backgroundColor: 'lightblue',
          border: '1px solid black',
          padding: '10px',
          width: '400px',
          boxSizing: 'border-box',
        }}>
          <h2 style={{ fontSize: '25px', textAlign: 'center' }}>Completed</h2>
          <div style={{ border: '1px solid black', padding: '10px', boxSizing: 'border-box', width: '100%' }}>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {completed.map((item, index) => (
                <li key={item.id} style={{ color: 'black', textDecoration: 'line-through', margin: '8px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <input type="checkbox" checked={item.checked} style={{ flexShrink: 0 }} onChange={() => removeCompleted1(index)} />
                  {editingId === item.id ? (
                    <input
                      autoFocus
                      value={item.text}
                      onChange={(e) => editItem(item.id, e.target.value, setCompleted)}
                      onBlur={stopEditing}
                      onKeyDown={(e) => { if (e.key === 'Enter') stopEditing() }}
                      style={{ flex: 1 }}
                    />
                  ) : (
                    <button onClick={() => setEditingId(item.id)} style={{ flex: 1, textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontSize: '15px', fontFamily: 'inherit', margin: 0 }}>{item.text}</button>
                  )}
                  <span onClick={() => removeCompleted(index)} style={{ cursor: 'pointer', color: 'red', textDecoration: 'none' }}>X</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default App