const page = async ({params} : {params : {id : string}} ) => {
    const {id} = await params;
  return (
    <div>
      <h1 className="text-3xl">User profile: {id} </h1>
    </div>
  )
}

export default page
