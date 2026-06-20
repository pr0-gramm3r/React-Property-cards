const ChgColor = ()=>{
    {const btn = document.querySelector("button");
        btn.style.color = "white";
        btn.style.backgroundColor = "#4b4d45";
        btn.innerHTML = `<i class = "fas fa-times-circle"></i> Work Under construction`
    };
};

const Head = () => {    
    return (
        <div className="head">
            <h2>Properties <i className="fas fa-home"></i></h2>
            <button onClick={ChgColor}>
                <i className="fas fa-plus-circle"></i> Add new Properties</button>
        </div>
    )
}

export default Head
