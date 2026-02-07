
function fetchData () {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = true;
            if(success) resolve ({ id:1, name: "fujel"});
            else reject("Failed to fetch data");
        }, 1000);
    })
}

// fetchData()
// .then(data => console.log("recieved", data))
// .catch(err => console.error("error", err));

async function getData() {
    try{
        const data = await fetchData();
        console.log("received", data);
    }catch(err) {
        console.error("error", err)
    }
}
getData();