function fetchData () {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = false;
            if(success) resolve ({ id:1, name: "fujel"});
            else reject("Failed to fetch data");
        }, 1000);
    })
}

fetchData()
.then(data => console.log("Data", data))
.catch(err => console.error("error", err))

async function run () {
    try{
        const result = await fetchData();
        console.log("result", result);
    }catch(err){
        console.error("error", err)
    }
}
run()