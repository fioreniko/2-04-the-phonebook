const Persons = ({filterList}) => {
  return (
    <>
      <h2>Numbers</h2>
      {filterList.map(person =>
        <div key={person.name}>{person.name} {person.number}
        </div>
      )}
    </>
  )
}

export default Persons;