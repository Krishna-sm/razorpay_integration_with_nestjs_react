import React from 'react'
import { useSearchParams } from 'react-router'

const FailedPage = () => {
  const query = useSearchParams()

  return (
    <div>Failed:  {query[0].get("order_id")} </div>

  )
}

 


export default FailedPage