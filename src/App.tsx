
import { useState } from 'react'
import './App.css'
import SampleData from './constant/data'

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [filter, setFilter] = useState('all');

  const data = SampleData
  const dropdown = [
    { value: 'all', label: 'All' },
    { value: 'credit', label: 'Credit' },
    { value: 'debit', label: 'Debit' },
  ]

  const TotalCredits = data.filter((item) => item.type === 'credit').reduce((acc, item) => acc + item.amount, 0)
  const TotalDebits = data.filter((item) => item.type === 'debit').reduce((acc, item) => acc + item.amount, 0)
  const NetBalance = TotalCredits - TotalDebits

  const FilteredData = data.filter((item) => filter === 'all' || item.type === filter);

  return (
    <>
      <div>
        {/* Filter by type */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'green' }}>
            Total Credits: {TotalCredits}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'red' }}>
            Total Debits: {TotalDebits}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'blue' }}>
            Net Balance: {NetBalance}
          </div>
        </div>
        <div>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <div onClick={() => setIsOpened(!isOpened)} style={{ cursor: 'pointer' }}>
              {filter}
            </div>
            {isOpened && (
              <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, backgroundColor: 'white', border: '1px solid #ccc', marginTop: '4px', padding: '4px', cursor: 'pointer' }}>
                {dropdown.map((item) => (
                  <div key={item.value} onClick={() => {
                    setFilter(item.value)
                    setIsOpened(false)
                  }}>
                    {item.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Amount</th>
              <th>Type</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {FilteredData.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.amount}</td>
                <td>{item.type}</td>
                <td>{item.status}</td>
                <td>{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default App
