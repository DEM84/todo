import { React } from 'react'
import Item from '../Item/index'

const List = props => {
    const data = props.data

    return (
        <ul>
            { data.map((item) => <Item data={item} /> ) }
        </ul>
    )
}

export default List