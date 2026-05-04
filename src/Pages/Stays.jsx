
import {useParams} from "react-router-dom"

const FeaturedStays = ()=> {

    const {stayId} = useParams()

    const staysData = [{
    id:1,
    name:"Taj Mahal",
    place:"Mumbai",
    data:"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."

},{
    id:2,
    name:" Mountains",
    place:"Mumbai",
    data:"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."

},{
    id:3,
    name:"Beach Access",
    place:"Mumbai",
    data:"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."

},{
    id:4,
    name:"City Center",
    place:"Mumbai",
    data:"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."

}]

const stayData = staysData.find(stay=>stay.id == stayId)

if (!stayData) return <h2>Stay not found!</h2>



return (
    <>
    <h1>{stayData.name} Details</h1>
    <p>place = {stayData.place}</p>
    <p>{stayData.data}</p>
    </>
)



}  

export default FeaturedStays