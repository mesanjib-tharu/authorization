
const Wrapper = (props) => {
    const { children, className } = props
    return (
        <div className={`mx-auto w-full h-full  p-5', ${className}`}>{children}</div>
    )
}

export default Wrapper