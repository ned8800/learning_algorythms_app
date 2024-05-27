
export async function GetMarkdownByID(id) {
    if(!Number.isInteger(parseInt(id))) {
        return(null)
    }

    
    const url = `http://127.0.0.1:8000/markdownfile?id=${id}`;
    const opts = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    };
    
    try {
        const response = await fetch(url, opts);
        if (!response.ok) {
            throw Error(response.statusText);
        }
        const mdText = await response.text();

        console.log(mdText);
        
        return(mdText);
        
    } catch(error) {
        console.log(error)
        return(null)
    }

}

