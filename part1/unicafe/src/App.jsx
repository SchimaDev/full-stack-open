import { useState } from 'react'

const Button = ({onClick, text}) => (
  <>
    <button onClick={onClick}>
      {text}
    </button>
  </>
)

const StatisticLine = ({text, value}) => (<tr><td>{text}</td><td>{value}</td></tr>)

const Statistics = ({good,neutral,bad}) => {
  const all = good + neutral + bad
  if (all < 1)
    return (
  <>
    <h1>Statistics</h1>
    <p>No feedback given</p>
  </>
  )
  else
  return (
  <>
    <h1>Statistics</h1>
    <table>
      <tbody>
        <StatisticLine text='good' value={good} />
        <StatisticLine text='neutral' value={neutral} />
        <StatisticLine text='bad' value={bad} />
        <StatisticLine text='all' value={all} />
        <StatisticLine text='average' value={(good - bad)/all} />
        <StatisticLine text='positive' value={((good/all) * 100) + '%'} />
      </tbody>
      
    </table>
    
  </>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const handleFeedbackButtonPress = (type) => {
    switch (type) {
      case 'good':
        setGood(good+1)
        break;

      case 'neutral':
        setNeutral(neutral+1)
        break;

      case 'bad':
        setBad(bad+1)
        break;
    
      default:
        //thow an error maybe
        break;
    }
  }

  return (
    <div>
      <h1>give feedback</h1>
      <Button onClick={() => handleFeedbackButtonPress('good')} text='good' />
      <Button onClick={() => handleFeedbackButtonPress('neutral')} text='neutral' />
      <Button onClick={() => handleFeedbackButtonPress('bad')} text='bad' />
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}

export default App