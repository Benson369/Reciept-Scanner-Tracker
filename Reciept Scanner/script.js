function scanReceipt()
{
    const input = document.getElementById("imageInput");
    const file = input.files[0];
    const keyword = "total";

    if (!file)
    {
        alert("Please upload an image first.");
        return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = function ()
    {
        const image = reader.result;

        document.getElementById("output").style.whiteSpace = "pre-wrap";
        document.getElementById("output").innerText = "Scanning...";

        Tesseract.recognize(
            image,
            "eng",
            {
                logger: m => console.log(m)
            }
        ).then(({ data: { text } }) =>
        {
            document.getElementById("output").innerText = text;

            const lines = text.split("\n");

            for (const line of lines)
            {
                const lowercaseLine = line.toLowerCase();

                const foundKeyword = lowercaseLine.includes(keyword);

                if (foundKeyword)
                {
                    console.log("Found:", line);
                }
            }
        });
    };
}
