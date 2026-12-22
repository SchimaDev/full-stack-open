const Header = (props) => {
  console.log(props)
  return (
    <>
      <h1>{props.course}</h1>
    </>
  )
}

const Content = (props) => {
  console.log(props)
  const rows = []
  for (let index = 0; index < props.parts.length; index++) {
    rows.push(
      <Part key={index} name={props.parts[index].name} exercises={props.parts[index].exercises}/>
    )}
  return (
    <div>
      {rows}
    </div>
  )
}

const Part = (props) => {
  console.log(props)
  return (
    <p> {props.name} {props.exercises}</p>
  )
}

const Total = (props) => {
  console.log(props)
  var sum = 0
  props.parts.forEach(part => {
    sum = sum + part.exercises
  });
  return (
    <p>Number of exercises {sum}</p>
  )
}


const App = () => {
  const course = 'Half Stack application development'
  const part1 = {
    name: 'Fundamentals of React',
    exercises: 10
  }
  const part2 = {
    name: 'Using props to pass data',
    exercises: 7
  }
  const part3 = {
    name: 'State of a component',
    exercises: 14
  }
  const parts = [part1, part2, part3]

  return (
    <div>
     <Header course={course} />
     <Content parts={parts}/>
     <Total parts={parts}/> 
    </div>
  )
}

export default App