const ImageKit = require('@imagekit/nodejs');

const imagekit = new ImageKit({

    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});
console.log(process.env.IMAGEKIT_PRIVATE_KEY);
console.log(process.env.IMAGEKIT_PUBLIC_KEY);
console.log(process.env.IMAGEKIT_URL_ENDPOINT);

async function uploadFile(file) {
    const result = await imagekit.files.upload({
        file: file.buffer.toString("base64"),
        fileName: `music_${Date.now()}`,
        folder:"yt-complete-backend/music"
    });
    return result.url;
}
module.exports = {
    uploadFile
};//this line of code is used to export an object that contains the uploadFile function. By exporting it, we can import and use this function in other files, such as controllers or route handlers, to handle file uploads to ImageKit.