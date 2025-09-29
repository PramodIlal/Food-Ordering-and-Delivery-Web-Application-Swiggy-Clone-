import { useParams } from "react-router"

export default function SearchFood() {
    const {id} = useParams();
    return(
        <h1>I am routed {id}</h1>
    )
}