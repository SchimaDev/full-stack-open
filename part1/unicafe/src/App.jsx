import { useState } from 'react'

const Button = ({onClick, text}) => (
  <>
    <button onClick={onClick}>
      {text}
    </button>
  </>
)

const Statistics = ({good,neutral,bad}) => {
  const all = good + neutral + bad
  let average = 0
  let positive = 0
  if (!all == 0) {
    average = (good - bad)/all
    positive = (good/all) * 100
  }
  return (
  <>
    <h1>Statistics</h1>
    <p>good {good}</p>
    <p>neutral {neutral}</p>
    <p>bad {bad}</p>
    <p>all {all}</p>
    <p>average {average}</p>
    <p>positive {positive}%</p>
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