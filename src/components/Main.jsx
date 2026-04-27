import Badge from "./library/Badge"
import Banner from "./library/Banner"
import Card from "./library/Card"


export default function Main(){
    return(
        <main>
            <div className="m-5">
                <h1 className="text-3xl text-center font-bold uppercase">Components overview</h1>
                <div className="mb-10">
                    <h2 className="text-2xl font-bold mb-2">Badge</h2>
                    <h3 className="text-xl font-semibold my-4">Sqaure badge</h3>
                    <Badge variant="badge-square" color="gray">Badge</Badge>
                     <Badge variant="badge-square" color="red">Badge</Badge>
                      <Badge variant="badge-square" color="yellow">Badge</Badge>
                       <Badge variant="badge-square" color="green">Badge</Badge>
                        <Badge variant="badge-square" color="blue">Badge</Badge>
                         <Badge variant="badge-square" color="indigo">Badge</Badge>
                          <Badge variant="badge-square" color="purple">Badge</Badge>
                           <Badge variant="badge-square" color="pink">Badge</Badge>
                     <h3 className="text-xl font-semibold my-4">Pill badge</h3>
                      <Badge variant="badge-pill" color="gray">Badge</Badge>
                     <Badge variant="badge-pill" color="red">Badge</Badge>
                      <Badge variant="badge-pill" color="yellow">Badge</Badge>
                       <Badge variant="badge-pill" color="green">Badge</Badge>
                        <Badge variant="badge-pill" color="blue">Badge</Badge>
                         <Badge variant="badge-pill" color="indigo">Badge</Badge>
                          <Badge variant="badge-pill" color="purple">Badge</Badge>
                           <Badge variant="badge-pill" color="pink">Badge</Badge>
                </div>
                <hr />
                <div className="mb-10 mt-5" >
                    <h2 className="text-2xl font-bold mb-2">Banner</h2>
                       <h3 className="text-xl font-semibold my-4">With message</h3>
                  <Banner variant="success" header="Congratulations!" message="You won 1 000 000$" />
                  <Banner variant="attention" header="Attention" message="Someone might have stolen your 1 000 000$" />
                  <Banner variant="error" header="Error" message="Your 1 000 000$ is gone" />
                  <Banner variant="info" header="Update" message="Police is after the thief of your 1 000 000$" />
            
            <h3 className="text-xl font-semibold my-4">Without message</h3>
                  <Banner variant="success" header="Congratulations!"  />
                  <Banner variant="attention" header="Attention" />
                  <Banner variant="error" header="Error" />
                  <Banner variant="info" header="Update" />
                </div>
                <hr />
                <div className="mb-10 mt-5">
                    <h2 className="text-2xl font-bold pb-2">Card</h2>
                    <Card header="Easy Deployment" message="Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna sit morbi lobortis." />
                </div>
                <div className="mb-10 mt-5">
                    <h2 className="text-2xl font-bold pb-2">Testimonial</h2>
                </div>
                </div>  
        </main>
    )
}