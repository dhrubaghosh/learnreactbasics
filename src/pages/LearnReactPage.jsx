import React, { useState } from "react";
import { ChevronRight, ChevronLeft, Home } from "lucide-react";

const LearnReactPage = () => {
  const [currentSlide, setCurrentSlide] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const slides = [
    {
      id: 1,
      title: "React",
      icon: "⚛️",
      content: `React is a JavaScript library for building user interfaces.

Key Points:
• Component-based architecture
• Virtual DOM for performance
• Declarative approach
• Reusable and maintainable`,
      code: `import React from 'react';

function App() {
  return (
    <div>
      <h1>Hello React!</h1>
      <p>My first app</p>
    </div>
  );
}

export default App;`,
    },
    {
      id: 2,
      title: "JSX",
      icon: "{}",
      content: `JSX lets you write HTML-like code in JavaScript.

Key Points:
• Looks like HTML
• Actually JavaScript
• Compiles to function calls
• Makes code readable`,
      code: `const name = 'Alice';

const element = (
  <div>
    <h1>Hello {name}!</h1>
    <p>Welcome to React</p>
  </div>
);

// Compiles to:
// React.createElement('div', null, ...)`,
    },
    {
      id: 3,
      title: "Components",
      icon: "🧩",
      content: `Components are reusable UI pieces.

Two Types:
• Functional Components
• Class Components

Key Points:
• Return JSX
• Reusable
• Testable`,
      code: `function Greeting() {
  return <h1>Hello!</h1>;
}

function Welcome({ name }) {
  return <h1>Hi, {name}!</h1>;
}

function App() {
  return (
    <div>
      <Greeting />
      <Welcome name="Alice" />
    </div>
  );
}`,
    },
    {
      id: 4,
      title: "Class Components",
      icon: "📦",
      content: `The old way to write React components.

Features:
• Extends React.Component
• Has render() method
• Uses this.state
• Method binding required

Modern apps use functional components.`,
      code: `class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState({ 
      count: this.state.count + 1 
    });
  }

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>+</button>
      </div>
    );
  }
}`,
    },
    {
      id: 5,
      title: "Lifecycle Methods",
      icon: "🔄",
      content: `Class component methods at different stages.

Methods:
• componentDidMount()
• componentDidUpdate()
• componentWillUnmount()

Note: Use hooks instead`,
      code: `class LifecycleDemo extends React.Component {
  componentDidMount() {
    console.log('Mounted');
  }

  componentDidUpdate() {
    console.log('Updated');
  }

  componentWillUnmount() {
    console.log('Unmounting');
  }

  render() {
    return <div>Class Component</div>;
  }
}

// Modern equivalent
function Demo() {
  useEffect(() => {
    console.log('Mounted');
    return () => console.log('Unmounting');
  }, []);
}`,
    },
    {
      id: 6,
      title: "Props",
      icon: "📦",
      content: `Props pass data from parent to child.

Key Points:
• Read-only
• One-way flow
• Make components flexible
• Function parameters`,
      code: `function Button({ label, color }) {
  return (
    <button style={{ background: color }}>
      {label}
    </button>
  );
}

function App() {
  return (
    <div>
      <Button label="Click" color="blue" />
      <Button label="Submit" color="green" />
    </div>
  );
}`,
    },
    {
      id: 7,
      title: "State",
      icon: "💾",
      content: `State is data that changes in a component.

Key Points:
• Mutable
• Causes re-render
• Never modify directly
• Use setState()`,
      code: `class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState({ 
      count: this.state.count + 1 
    });
  }

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>+</button>
      </div>
    );
  }
}`,
    },
    {
      id: 8,
      title: "useState Hook",
      icon: "🎣",
      content: `useState adds state to functional components.

Key Points:
• Modern approach
• Returns [value, setter]
• Call multiple times
• Top level only`,
      code: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        +
      </button>

      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  );
}`,
    },
    {
      id: 9,
      title: "Event Handling",
      icon: "🖱️",
      content: `Handle user interactions in React.

Common Events:
• onClick
• onChange
• onSubmit
• onFocus/onBlur
• onMouseEnter/Leave`,
      code: `function EventDemo() {
  const handleClick = () => {
    alert('Clicked!');
  };

  const handleChange = (e) => {
    console.log(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted');
  };

  return (
    <div>
      <button onClick={handleClick}>Click</button>
      <input onChange={handleChange} />
      <form onSubmit={handleSubmit}>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}`,
    },
    {
      id: 10,
      title: "Conditional Rendering",
      icon: "❓",
      content: `Show/hide elements based on conditions.

Methods:
• If/Else
• Ternary operator
• Logical AND (&&)
• Return null`,
      code: `function LoginStatus({ isLoggedIn }) {
  if (!isLoggedIn) {
    return <p>Please log in</p>;
  }

  return (
    <div>
      {isLoggedIn ? (
        <p>Welcome!</p>
      ) : (
        <p>Not logged in</p>
      )}

      {isLoggedIn && <button>Logout</button>}
    </div>
  );
}`,
    },
    {
      id: 11,
      title: "Lists & Keys",
      icon: "📋",
      content: `Render dynamic lists with map().

Key Points:
• Use map() for arrays
• Add key prop
• Use unique IDs
• Never use index`,
      code: `function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React' },
    { id: 2, text: 'Build app' },
    { id: 3, text: 'Master hooks' }
  ]);

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          {todo.text}
          <button onClick={() => 
            setTodos(todos.filter(
              t => t.id !== todo.id
            ))
          }>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}`,
    },
    {
      id: 12,
      title: "Forms",
      icon: "📝",
      content: `Handle form inputs with controlled components.

Key Points:
• State is source of truth
• Value from state
• Update on onChange
• Handle onSubmit`,
      code: `function LoginForm() {
  const [form, setForm] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" 
        value={form.email}
        onChange={handleChange} />
      <input name="password" 
        value={form.password}
        onChange={handleChange} />
      <button type="submit">Login</button>
    </form>
  );
}`,
    },
    {
      id: 13,
      title: "useEffect Hook",
      icon: "⚡",
      content: `Perform side effects in functional components.

Dependency Array:
• No array: runs every render
• []: runs once on mount
• [dep]: runs when dep changes`,
      code: `import { useState, useEffect } from 'react';

function DataFetcher() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(result => {
        setData(result);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  return <div>{JSON.stringify(data)}</div>;
}`,
    },
    {
      id: 14,
      title: "Virtual DOM",
      icon: "🖥️",
      content: `React's in-memory DOM representation.

How It Works:
• Updates Virtual DOM
• Compares old vs new
• Updates real DOM only when changed
• Improves performance`,
      code: `function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Count: {count}</h1>
      
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      
      <p>Static text</p>
      
      {/* Only changed parts re-render */}
    </div>
  );
}`,
    },
    {
      id: 15,
      title: "Context API",
      icon: "🌐",
      content: `Share state without prop drilling.

Use Cases:
• Theme (light/dark)
• Authentication
• User info
• Global settings`,
      code: `import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function Header() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <div style={{
      background: theme === 'dark' ? '#000' : '#fff'
    }}>
      <button onClick={() => 
        setTheme(theme === 'dark' ? 'light' : 'dark')}>
        Toggle
      </button>
    </div>
  );
}`,
    },
  ];

  const goToNextSlide = () => {
    if (currentSlide < slides.length) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const goToPreviousSlide = () => {
    if (currentSlide > 1) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  if (currentSlide === null) {
    return <HomePage slides={slides} onSelectSlide={setCurrentSlide} />;
  }

  const slide = slides.find((s) => s.id === currentSlide);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      <div className="bg-white shadow border-b border-gray-200 px-8 py-4 flex items-center justify-between">
        <button
          onClick={() => setCurrentSlide(null)}
          className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded transition"
        >
          <Home size={20} />
          <span>Back</span>
        </button>
        <h1 className="text-2xl font-bold text-gray-900">{slide.title}</h1>
        <div className="text-sm text-gray-600">
          {currentSlide}/{slides.length}
        </div>
      </div>

      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow p-8">
            <div className="text-6xl mb-4">{slide.icon}</div>
            <div className="text-gray-700 whitespace-pre-line text-sm leading-relaxed">
              {slide.content}
            </div>
          </div>

          <div className="bg-gray-900 rounded-xl shadow p-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-bold">Code Example</h3>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(slide.code);
                  setCopiedId(slide.id);
                  setTimeout(() => setCopiedId(null), 2000);
                }}
                className={`px-3 py-1 text-sm rounded transition font-semibold ${
                  copiedId === slide.id
                    ? "bg-green-500 text-white"
                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                }`}
              >
                {copiedId === slide.id ? "Copied" : "Copy"}
              </button>
            </div>
            <div className="bg-gray-800 rounded p-4 overflow-auto max-h-96">
              <pre className="text-gray-100 font-mono text-sm leading-relaxed">
                <code>{slide.code}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-t border-gray-200 px-8 py-6 shadow">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button
            onClick={goToPreviousSlide}
            disabled={currentSlide === 1}
            className={`flex items-center gap-2 px-6 py-2 rounded font-semibold transition ${
              currentSlide === 1
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
          >
            <ChevronLeft size={20} />
            Previous
          </button>

          <div className="w-48 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 transition-all"
              style={{ width: `${(currentSlide / slides.length) * 100}%` }}
            ></div>
          </div>

          <span className="text-sm font-bold text-gray-700 whitespace-nowrap">
            {currentSlide}/{slides.length}
          </span>

          <button
            onClick={goToNextSlide}
            disabled={currentSlide === slides.length}
            className={`flex items-center gap-2 px-6 py-2 rounded font-semibold transition ${
              currentSlide === slides.length
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
          >
            Next
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

function HomePage({ slides, onSelectSlide }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-indigo-900 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-2">React Learning</h1>
          <p className="text-lg text-gray-300">15 Topics • Click to Learn</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {slides.map((slide) => (
            <button
              key={slide.id}
              onClick={() => onSelectSlide(slide.id)}
              className="group bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-center border-2 border-transparent hover:border-indigo-500"
            >
              <div className="text-5xl mb-3">{slide.icon}</div>
              <h3 className="text-base font-bold text-gray-900">
                {slide.title}
              </h3>
              <p className="text-xs text-gray-500 mt-2">{slide.id}/15</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LearnReactPage;
