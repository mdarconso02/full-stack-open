const Header = (props) => {
  return <h1>{props.name}</h1>
}

const Part = (props) => {
  return (
    <div>
      <p> The course {props.part} has {props.exercises} exercises.
      </p>
    </div>
  )
}

const Content = (props) => {
  return (
    <div>
      <p>Content of the course:</p>
      <Part part={props.contentOfCourse.part1} exercises={props.contentOfCourse.exercises1} />
      <Part part={props.contentOfCourse.part2} exercises={props.contentOfCourse.exercises2} />
      <Part part={props.contentOfCourse.part3} exercises={props.contentOfCourse.exercises3} />
    </div>
  )
}

const Total = (props) => {

  return (
    <div>
      <p>Total number of exercises:
        {props.contentOfCourse.exercises1 + props.contentOfCourse.exercises2 + props.contentOfCourse.exercises3}
      </p>
    </div>
  )
}

const App = () => {

  const nameOfCourse = {
    name: 'Half Stack application development'
  }

  const contentOfCourse = {
    part1: 'Fundamentals of React',
    exercises1: 10,
    part2: 'Using props to pass data',
    exercises2: 7,
    part3: 'State of a component',
    exercises3: 14
  }

  return (
    <div>
      <Header name={nameOfCourse.name} />
      <Content contentOfCourse={contentOfCourse} />
      <Total contentOfCourse={contentOfCourse} />
    </div>
  )
}

export default App