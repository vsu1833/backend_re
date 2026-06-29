// read official documentation of imagekit to understand how to use it in our project

const ImageKit = require('@imagekit/nodejs');

const imagekit = new ImageKit({
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
})

async function uploadeFile(buffer)
{
    const result = await imagekit.files.upload({
        file : buffer.toString('base64'),
        fileName : "image.jpg",
    })
    return result;
}

module.exports = uploadeFile;