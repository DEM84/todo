import { React } from 'react'

const Item = props => {
    const data = props.data

    return (
        <li>
            { data }
        </li>
    )
}

export default Item