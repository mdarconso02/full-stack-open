const Header = (props) => {
  console.log(props)
  return <h1>{props.name}</h1>
}

const Part = (props) => {
  console.log(props)
  return (
    <div>
      <p> The course {props.part.name} has {props.part.exercises} exercises.
      </p>
    </div>
  )
}

const Content = (props) => {
  console.log(props)
  return (
    <div>
      <p>Content of the course:</p>
      <Part part={props.part1} />
      <Part part={props.part2} />
      <Part part={props.part3} />
    </div>
  )
}

const Total = (props) => {
  console.log(props)
  return (
    <div>
      <p>Total number of exercises:  {props.part1.exercises + props.part2.exercises + props.part3.exercises}

      </p>
    </div>
  )
}

const App = () => {

  const nameOfCourse = 'Half Stack application development'

  const part1 =
  {
    name: 'Fundamentals of React',
    exercises: 10
  }
  const part2 =
  {
    name: 'Using props to pass data',
    exercises: 7
  }
  const part3 =
  {
    name: 'State of a component',
    exercises: 14
  }

  return (
    <div>
      <Header name={nameOfCourse} />
      <Content part1={part1} part2={part2} part3={part3} />
      <Total part1={part1} part2={part2} part3={part3} />
    </div>
  )
}

export default App