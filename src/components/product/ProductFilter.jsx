import React from 'react'
import { useDebounce } from "../../hooks/useDebounce"

function ProductFilter({q, category, sort, onChange}) {

  const [state, setState] = React.useState({
    q: null,
    category: null,
    sort: null
  })

const debouncedQuery = useDebounce(q, 400);
useEffect(() => { if (debouncedQuery) search(debouncedQuery); }, [debouncedQuery]);


  return (
    <>
      <input type="search" value={state.q} onChange={onChange}/>
    </>
  )
}

export default ProductFilter
