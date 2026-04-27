export default function Badge({children, variant, color}){


    return(
        <>
        {variant === "badge-square" ? <span className={`badge-square ${color}`}>{children}</span> : null}
        
        {variant === "badge-pill" ? <span className={`badge-pill ${color}`}>{children}</span> : null}
        
        </>
    )
}