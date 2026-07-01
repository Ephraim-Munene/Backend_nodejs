const fs = require("fs");

fs.writeFile("test.txt", "this is a test", (err) => {
    if(err) throw err;
    console.log("file written succesfully");

});

