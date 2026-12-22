const Header = (props) => {
  console.log(props)
  return (
    <>
      <h1>{props.course.name}</h1>
    </>
  )
}

const Content = (props) => {
  console.log(props)
  const parts = props.course.parts
  const rows = []
  for (let index = 0; index < parts.length; index++) {
    rows.push(
      <Part key={index} name={parts[index].name} exercises={parts[index].exercises}/>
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
  const parts = props.course.parts
  console.log(props)
  var sum = 0
  parts.forEach(part => {
    sum = sum + part.exercises
  });
  return (
    <p>Number of exercises {sum}</p>
  )
}


const App = () => {
  const course = {
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10
      },
      {
        name: 'Using props to pass data',
        exercises: 7
      },
      {
        name: 'State of a component',
        exercises: 14
      }
    ]
  }

  return (
    <div>
     <Header course={course} />
     <Content course={course}/>
     <Total course={course}/> 
    </div>
  )
}

export default App