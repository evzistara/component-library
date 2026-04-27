import Badge from "./library/Badge"


export default function Main(){
    return(
        <main>
            <div className="p-5">
                <h1 className="text-3xl text-center font-bold ">Components overview</h1>
                <div className="pb-5">
                    <h2 className="text-xl font-bold mb-2">Badge</h2>
                    <h3 className="text-l font-semibold my-4">Sqaure badge</h3>
                    <Badge variant="badge-square" color="gray">Badge</Badge>
                     <Badge variant="badge-square" color="red">Badge</Badge>
                      <Badge variant="badge-square" color="yellow">Badge</Badge>
                       <Badge variant="badge-square" color="green">Badge</Badge>
                        <Badge variant="badge-square" color="blue">Badge</Badge>
                         <Badge variant="badge-square" color="indigo">Badge</Badge>
                          <Badge variant="badge-square" color="purple">Badge</Badge>
                           <Badge variant="badge-square" color="pink">Badge</Badge>
                     <h3 className="text-l font-semibold my-4">Pill badge</h3>
                      <Badge variant="badge-pill" color="gray">Badge</Badge>
                     <Badge variant="badge-pill" color="red">Badge</Badge>
                      <Badge variant="badge-pill" color="yellow">Badge</Badge>
                       <Badge variant="badge-pill" color="green">Badge</Badge>
                        <Badge variant="badge-pill" color="blue">Badge</Badge>
                         <Badge variant="badge-pill" color="indigo">Badge</Badge>
                          <Badge variant="badge-pill" color="purple">Badge</Badge>
                           <Badge variant="badge-pill" color="pink">Badge</Badge>
                </div>
                <div className="pb-2" >
                    <h2 className="text-xl font-bold pb-2">Banner</h2>
                </div>
                <div className="pb-2">
                    <h2 className="text-xl font-bold pb-2">Card</h2>
                </div>
                <div className="pb-2">
                    <h2 className="text-xl font-bold pb-2">Testimonial</h2>
                </div>
                </div>  
        </main>
    )
}