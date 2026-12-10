import { useState } from 'react'
const Statistics = ({ good, neutral, bad }) => {

  const all = good + neutral + bad
  let average
  let positive

  if (all === 0) {
    return (<p>No feedback given</p>)

  }
  average = (good - bad) / all
  positive = (good / all) * 100


  return (
    <div>
      <h2>Statistics</h2>
      <table>
        <tbody>

          <StatisticLine text="Good" feedback={good} />
          <StatisticLine text="Neutral" feedback={neutral} />
          <StatisticLine text="Bad" feedback={bad} />
          <StatisticLine text="All" feedback={all} />
          <StatisticLine text="Average" feedback={average} />
          <StatisticLine text="Positive" feedback={positive.toFixed(1) + ' %'} />
        </tbody>
      </table>
    </div>
  )

}

const Button = ({ handleClick, text }) => {
  return (
    <button onClick={handleClick}> {text}</button>
  )
}

const StatisticLine = ({ text, feedback }) => {
  return (
    <tr>
      <td>{text}</td>
      <td>{feedback}</td>
    </tr>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <h1>Give feedback</h1>
      <Button handleClick={() => setGood(good + 1)} text="Good" />
      <Button handleClick={() => setNeutral(neutral + 1)} text="Neutral" />
      <Button handleClick={() => setBad(bad + 1)} text="Bad" />
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}

export default App