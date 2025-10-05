// code.js
figma.ui.onmessage = async (msg) => {
    if (msg.type === "fetch-horoscope") {
        const url = `https://cors-anywhere.com/https://horoscope-app-api.vercel.app/api/v1/get-horoscope/${msg.period}?sign=${msg.sign}&day=TODAY`;
        try {
            const res = await fetch(url, {
                method: "GET",
                headers: {
                    "accept": "application/json",
                    "Access-Control-Allow-Origin": "*"
                }
            });
            const data = await res.json();
            figma.ui.postMessage({ type: "horoscope-result", data });
        } catch (e) {
            figma.ui.postMessage({ type: "horoscope-error", error: e.message });
        }
    }
};


figma.showUI(__html__, { width: 300, height: 400 });