function fetchData (callback) {
    setTimeout(() => {
        console.log("fetch Data!");
        callback(null, {id: 1, name: "fujel"});
    }, 1000);
}

// useCallback
fetchData((err, data) => {
    if(err){
        console.error("Error", err);
    }else{
        console.log("recieved", data);
    }
})