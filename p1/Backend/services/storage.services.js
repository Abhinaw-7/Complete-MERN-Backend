const { ImageKit} = require("@imagekit/nodejs")

const imageKit = new ImageKit({
    privateKey:"private_iY/hIK0P6MCp3Y0a56miG4VwE6g=",

})
async function uploadFile(buffer){
    console.log(buffer)
    const result= await imageKit.files.upload({
        file:buffer.toString("base64"),
        fileName:"image.jpg"
    })
    return result;
}
module.exports = uploadFile