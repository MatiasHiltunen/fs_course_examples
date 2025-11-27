function CreatedBy({ createdBy }) {
    return (
      <div className="created-by">
        <p>{createdBy.lastName} {createdBy.firstName}</p>
        <p>{createdBy.email}</p>
      </div>
    );
  }
  
  export default CreatedBy;