import React from 'react'
import { useSearchParams } from 'react-router'

const SuccessPage = () => {
  const query = useSearchParams()
  return (
    <div>SUccess  {query[0].get("order_id")} </div>
  )
}

export default SuccessPage