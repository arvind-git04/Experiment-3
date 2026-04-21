import { useState } from 'react'
import Header from './components/Header.jsx'
import Experiment1 from './experiments/Experiment1.jsx'
import Experiment2 from './experiments/Experiment2.jsx'
import Experiment3 from './experiments/Experiment3.jsx'
import './App.css'

const experiments = [
  { id: 1, label: 'Exp 01', title: 'ProductCard Component', component: Experiment1 },
  { id: 2, label: 'Exp 02', title: 'Library Management', component: Experiment2 },
  { id: 3, label: 'Exp 03', title: 'OOP Inheritance', component: Experiment3 },
]

export default function App() {
  const [active, setActive] = useState(1)
  const current = experiments.find(e => e.id === active)
  const Component = current.component

  return (
    <div className="app">
      <Header experiments={experiments} active={active} setActive={setActive} />
      <main className="main-content">
        <div className="exp-badge">
          <span className="exp-num">{current.label}</span>
          <span className="exp-title">{current.title}</span>
        </div>
        <Component />
      </main>
    </div>
  )
}
