document.addEventListener("DOMContentLoaded", () => {
    let btn = document.getElementById("btn");
    let paraDiv = document.getElementById("para");


    const fetchQuote = async () => {
        paraDiv.innerHTML = "<p>Fetching...💥</p>";
        let res = await fetch("https://api.api-ninjas.com/v2/randomquotes", {
            headers: {
                "X-Api-Key": "mrN0XJA2pnNT5nfyT2IuD1c0fwEhajyOZQcftsh4"

            }
        });
        let data = await res.json();
        paraDiv.innerText = `${data[0].quote} - ${data[0].author}`;
    }
    btn.addEventListener("click", fetchQuote);
});